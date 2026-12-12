import { usePermissionGuard } from "@/hooks/auth/usePermissionGuard";
import { useDrawerNavigation } from "@/hooks/drawer/useDrawerNavigation";
import useTableSession from "@/hooks/table/useTableSession";
import { useDictionary } from "@/hooks/useDictionary";
import useOperationStatus from "@/hooks/useOperationStatus";
import { Routes } from "@/io/config/routes";
import { browserStorageManager } from "@/state/browser-storage-manager";
import { Dictionary } from "@/types/dictionary";
import { FormTemplateType, FormTypeMap, LifecycleStageMap, PROPERTY_GROUP_TYPE, PropertyGroup, PropertyShape, PropertyShapeOrGroup, RegistryStatusMap, TYPE_KEY, VALUE_KEY } from "@/types/form";
import Button from "@/ui/interaction/button";
import { parsePropertyShapeOrGroupList } from "@/ui/interaction/form/form-utils";
import Checkbox from "@/ui/interaction/input/checkbox";
import { getId } from "@/utils/client-utils";
import { PRIORITY_KEY } from "@/utils/constants";
import { useIsSyncing } from "@/utils/db/dexie-form-repository";
import { FormSessionContextProvider } from "@/utils/form/FormSessionContext";
import { queryInternalTaskFormTemplate } from "@/utils/internal-api-services";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { flexRender, Row } from "@tanstack/react-table";
import { History } from "lucide-react";
import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { FieldValues, useForm, UseFormReturn } from "react-hook-form";
import LoadingSpinner from "../../loader/spinner";
import CutPasteAction from "../action/cut-paste-action";
import DragActionHandle from "../action/drag-action-handle";
import RegistryRowAction from "../action/registry-row-action";
import EditableTableCell from "../cell/editable-table-cell";
import TableCell from "../cell/table-cell";
import { EnhancedColumnDef, getRowRecordId, semanticTableFeatures } from "../registry/registry-table-utils";

interface TableRowProps {
  id: string;
  accountType: string;
  disableRowAction: boolean;
  row: Row<typeof semanticTableFeatures, FieldValues>;
  triggerRefresh: () => void;
}

export interface TableRowHandle {
  getRowData: () => FieldValues;
}

/**
 * This component renders a draggable table row with an action menu on the first cell.
 *
 * @param {string} id The unique identifier for the row.
 * @param {string} accountType The type of account for billing capabilities.
 * @param {boolean} disableRowAction Hides the row actions for the user if true.
 * @param triggerRefresh A function to refresh the table when required.
 * @param {React.ReactNode} children The content of the row.
 */
export function TableRowRender(props: Readonly<TableRowProps>, ref: React.ForwardedRef<TableRowHandle>) {
  const dict: Dictionary = useDictionary();
  const [isBulkEditMode, setIsBulkEditMode] = useState<boolean>(false);
  const [dispatchFormFields, setDispatchFormFields] = useState<Record<string, PropertyShape>>({});

  const { isLoading, resetFormSession } = useOperationStatus();
  const { navigateToDrawer } = useDrawerNavigation();
  const isPermitted = usePermissionGuard();
  const { transform, transition, setNodeRef, isDragging } = useSortable({
    id: props.row?.id,
  });


  const { activeRowId, recordType, lifecycleStage, tableDescriptor, setActiveRowId, setHistoryId, setIsOpenHistoryModal, isBulkActionPermitted } = useTableSession();
  const isSyncing: boolean = useIsSyncing();

  const isSelected: boolean = props.row?.getIsSelected();
  const isActive: boolean = activeRowId === props.id;
  const isHighPriority: boolean = props.row?.original?.[PRIORITY_KEY] === "true" && (lifecycleStage === LifecycleStageMap.OUTSTANDING || lifecycleStage === LifecycleStageMap.SCHEDULED || lifecycleStage === LifecycleStageMap.PLANNER);

  const rowBackgroundClass: string = isActive
    ? "bg-row-active-background hover:bg-row-active-background-hover"
    : isSelected
      ? "bg-row-selected-background hover:bg-row-selected-background-hover"
      : isHighPriority
        ? "bg-row-priority-background hover:bg-row-priority-background-hover"
        : "bg-muted hover:bg-background";

  const onRowClick = async (row: FieldValues) => {
    if (isLoading) return;
    const recordId: string = getRowRecordId(row);
    setActiveRowId(recordId);
    // Clear any stored form data when clicking on a row
    browserStorageManager.clear();
    resetFormSession();
    if (
      lifecycleStage === LifecycleStageMap.TASKS ||
      lifecycleStage === LifecycleStageMap.OUTSTANDING ||
      lifecycleStage === LifecycleStageMap.SCHEDULED
    ) {
      // Determine the appropriate task route based on status and permissions
      if (isPermitted("operation") &&
        ((row.status as string).toLowerCase() === RegistryStatusMap.NEW ||
          ((row.status as string).toLowerCase() === RegistryStatusMap.ASSIGNED &&
            lifecycleStage === LifecycleStageMap.SCHEDULED))
      ) {
        navigateToDrawer(Routes.REGISTRY_TASK, `${FormTypeMap.DISPATCH}?id=${recordId}`);
      } else if (isPermitted("completeTask") &&
        (row.status as string).toLowerCase() === RegistryStatusMap.ASSIGNED
      ) {
        navigateToDrawer(Routes.REGISTRY_TASK, `${FormTypeMap.COMPLETE}?id=${recordId}`);
      } else {
        navigateToDrawer(Routes.REGISTRY_TASK, `${FormTypeMap.VIEW}?id=${recordId}`);
      }
    } else if (lifecycleStage === LifecycleStageMap.CLOSED) {
      navigateToDrawer(Routes.REGISTRY_TASK, `${FormTypeMap.VIEW}?id=${recordId}`);
    } else if (lifecycleStage === LifecycleStageMap.INVOICE) {
      navigateToDrawer(Routes.REGISTRY, recordType, recordId);
    } else if (lifecycleStage === LifecycleStageMap.ACTIVE || lifecycleStage === LifecycleStageMap.ARCHIVE) {
      navigateToDrawer(Routes.REGISTRY, recordType, recordId);
    } else if (lifecycleStage != LifecycleStageMap.PLANNER) {
      const registryRoute: string = isPermitted("edit") ? Routes.REGISTRY_EDIT : Routes.REGISTRY;
      navigateToDrawer(registryRoute, recordType, recordId);
    }
  };

  const form: UseFormReturn = useForm({
    defaultValues: {},
  });

  useEffect(() => {
    // Declare an async function to retrieve the form template for executing the target action
    const getFormTemplate = async (): Promise<void> => {
      setDispatchFormFields({});
      try {
        const template: FormTemplateType = await queryInternalTaskFormTemplate(FormTypeMap.DISPATCH, props.id);
        const initialState: FieldValues = {
          lockField: [] // An array that stores all fields that should be locked (disabled)
        };
        const fields: PropertyShapeOrGroup[] = parsePropertyShapeOrGroupList(initialState, FormTypeMap.MASS_EDIT, template?.property, {});
        fields.forEach((field) => {
          if (field[TYPE_KEY].includes(PROPERTY_GROUP_TYPE)) {
            (field as PropertyGroup).property.forEach((nestedField) => {
              setDispatchFormFields((prev) => ({
                ...prev,
                [nestedField.name[VALUE_KEY].replaceAll(" ", "_")]: nestedField
              }));
            })
          } else {
            const fieldShape: PropertyShape = field as PropertyShape;
            setDispatchFormFields((prev) => ({
              ...prev,
              [fieldShape.name[VALUE_KEY].replaceAll(" ", "_")]: fieldShape
            }));
          }
        });
        delete initialState.lockField;
        // reset form data state on use effect
        form.reset(initialState);
      } catch (error) {
        console.error("Failed to fetch form template:", error);
      }
    };

    if (isBulkEditMode) {
      getFormTemplate();
    }
  }, [props.id, isBulkEditMode]);

  useImperativeHandle(ref, () => ({
    getRowData: () => {
      if (props.row.getIsSelected()) {
        return {
          ...form.getValues(),
          id: props.id,
          contract: props.row.original.id,
          date: props.row.original.date,
        };
      }
      return {};
    }
  }));

  return (
    <FormSessionContextProvider formType={FormTypeMap.MASS_EDIT} entityType="">
      <tr
        ref={setNodeRef}
        style={{
          transform: CSS.Transform.toString(transform),
          transition: transition,
        }}
        onClick={() => {
          if (tableDescriptor.isBulkDispatchEdit && !isBulkEditMode) {
            setIsBulkEditMode(true);
            // Selection only on first click
            props.row.toggleSelected(!props.row.getIsSelected());
          }
        }}
        className={`border-b border-border text-left relative isolate ${isDragging ? "z-sticky-cell opacity-70" : ""} ${rowBackgroundClass}`}
      >
        <TableCell className={`sticky left-0 z-sticky-cell cursor-default ${rowBackgroundClass}`}>
          <div className="flex items-center justify-evenly gap-0.5">
            {(!props.disableRowAction || lifecycleStage == LifecycleStageMap.PLANNER) && <DragActionHandle
              disabled={isLoading || ((tableDescriptor.table.getIsSomePageRowsSelected() || tableDescriptor.table.getIsAllRowsSelected()) && lifecycleStage == LifecycleStageMap.PLANNER)}
              id={props.row.id} />}
            {lifecycleStage == LifecycleStageMap.PLANNER && <CutPasteAction
              id={props.row.id}
              disabled={isLoading || ((tableDescriptor.table.getIsSomePageRowsSelected() || tableDescriptor.table.getIsAllRowsSelected()) && lifecycleStage == LifecycleStageMap.PLANNER)}
            />}
            {!tableDescriptor.isBulkDispatchEdit && <RegistryRowAction
              recordType={recordType}
              accountType={props.accountType}
              lifecycleStage={lifecycleStage}
              row={props.row.original}
              triggerRefresh={props.triggerRefresh}
              setActiveRowId={setActiveRowId}
            />}
            {!props.disableRowAction && !tableDescriptor.isBulkDispatchEdit && <Button
              leftIcon={History}
              size="icon"
              variant="ghost"
              tooltipText={dict.title.history}
              tooltipDisableHoverablePopup
              aria-label={`${dict.title.history}, ${props.row.original.id}`}
              onClick={() => {
                setHistoryId(props.id);
                setIsOpenHistoryModal(true);
              }}
            />}
            {isBulkActionPermitted && (
              <Checkbox
                aria-label={props.row.id}
                className="mx-4 w-4 h-4 cursor-pointer"
                disabled={isLoading}
                checked={props.row.getIsSelected()}
                handleChange={(checked) => {
                  if (lifecycleStage == LifecycleStageMap.BILLABLE) {
                    tableDescriptor.setSelectedRows(props.id, !checked);
                  }
                  props.row.toggleSelected(checked);
                }}
              />
            )}
          </div>
        </TableCell>
        {props.row.getVisibleCells().map((cell, index) => {
          if (tableDescriptor.isBulkDispatchEdit &&
            (cell.column.columnDef as EnhancedColumnDef<FieldValues>).stage == FormTypeMap.DISPATCH) {
            return isSyncing ?
              <td key={cell.id + index}>
                <LoadingSpinner size="sm" />
              </td>
              : <EditableTableCell
                key={cell.id + index}
                isBulkEditMode={isBulkEditMode}
                fieldShape={dispatchFormFields[cell.column.id]}
                form={form}
              >
                {flexRender(
                  cell.column.columnDef.cell,
                  cell.getContext()
                )}
              </EditableTableCell>;
          } else {
            return <TableCell
              key={cell.id + index}
              width={cell.column.getSize()}
              className="cursor-pointer"
              style={(cell.column.columnDef as EnhancedColumnDef<FieldValues>)
                .getCellStyles(cell.getValue() == null ? null : String(cell.getValue()), tableDescriptor.currentConditionalFormatPreset)}
              onClick={
                tableDescriptor.isBulkDispatchEdit ? undefined : () => {
                  if (lifecycleStage == LifecycleStageMap.BILLABLE || lifecycleStage == LifecycleStageMap.PLANNER) {
                    const isSelected: boolean = props.row.getIsSelected();
                    tableDescriptor.setSelectedRows(
                      getId(props.row.getValue("event_id")), isSelected);
                    props.row.toggleSelected(!isSelected);
                  } else {
                    onRowClick(props.row.original as FieldValues);
                  }
                }
              }
            >
              {
                flexRender(
                  cell.column.columnDef.cell,
                  cell.getContext()
                )}
            </TableCell>
          }
        })}
      </tr>
    </FormSessionContextProvider >
  );
};

const TableRow = forwardRef(TableRowRender);
export default TableRow;
