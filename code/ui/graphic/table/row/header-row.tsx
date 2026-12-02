import { usePermissionGuard } from "@/hooks/auth/usePermissionGuard";
import { useDrawerNavigation } from "@/hooks/drawer/useDrawerNavigation";
import useTableSession from "@/hooks/table/useTableSession";
import { useDictionary } from "@/hooks/useDictionary";
import useOperationStatus from "@/hooks/useOperationStatus";
import { Routes } from "@/io/config/routes";
import { browserStorageManager } from "@/state/browser-storage-manager";
import { AgentResponseBody, InternalApiIdentifierMap } from "@/types/backend-agent";
import { Dictionary } from "@/types/dictionary";
import { FormTypeMap, LifecycleStageMap, RegistryTaskOption } from "@/types/form";
import { JsonObject } from "@/types/json";
import { RegistryExportSettings } from "@/types/settings";
import FileDownloadButtons from "@/ui/interaction/action/download/file-download";
import DraftTemplateButton from "@/ui/interaction/action/draft-template/draft-template-button";
import PopoverActionButton from "@/ui/interaction/action/popover/popover-button";
import { toast } from "@/ui/interaction/action/toast/toast";
import Button from "@/ui/interaction/button";
import Checkbox from "@/ui/interaction/input/checkbox";
import { getId } from "@/utils/client-utils";
import { BULK_IDENTIFIER, FLAG_KEY } from "@/utils/constants";
import { makeInternalRegistryAPIwithParams, queryInternalApi } from "@/utils/internal-api-services";
import { Header } from "@tanstack/react-table";
import { Check, ChevronDown, ChevronUp, CircleCheckBig, ClipboardPlus } from "lucide-react";
import { HTTP_METHOD } from "next/dist/server/web/http";
import { useState } from "react";
import { DateRange } from "react-day-picker";
import { FieldValues } from "react-hook-form";
import HeaderCell from "../cell/header-cell";
import TableCell from "../cell/table-cell";
import { EnhancedColumnDef, getRowRecordId, semanticTableFeatures } from "../registry/registry-table-utils";

interface HeaderRowProps {
  accountType: string;
  headers: Header<typeof semanticTableFeatures, FieldValues, unknown>[];
  triggerRefresh: () => void;
  selectedDate?: DateRange;
}

/**
 * This component renders a header row with a bulk action menu in the first column.
 *
 * @param {string} accountType The type of account for billing capabilities.
 * @param { Header[]} headers Column metadata in tan stack format.
 * @param triggerRefresh A function to refresh the table when required.
 * @param {DateRange} selectedDate Optional parameter for the currently selected date.
 */
export default function HeaderRow(props: Readonly<HeaderRowProps>) {
  const dict: Dictionary = useDictionary();
  const [isActionMenuOpen, setIsActionMenuOpen] = useState<boolean>(false);
  const [isOpeningBulkDispatch, setIsOpeningBulkDispatch] = useState<boolean>(false);
  const isPermitted = usePermissionGuard();
  const { navigateToDrawer } = useDrawerNavigation();
  const { isLoading, startLoading, stopLoading, resetFormSession } = useOperationStatus();
  const { recordType, lifecycleStage, tableDescriptor, isBulkActionPermitted, exportOptions, onBulkEditSubmit } = useTableSession();
  const numberOfSelectedRows: number = tableDescriptor.table.getSelectedRowModel().rows.length;
  const hasAmendedStatus: boolean = tableDescriptor.table.getSelectedRowModel().rows.some(
    (row) => (row.original.status as string)?.toLowerCase() === "amended"
  );

  const bulkExportOptions: RegistryExportSettings[] = exportOptions.filter((exportOption) => exportOption.isBulk);

  const handleBulkAction = async (action: "approve" | "resubmit") => {
    const selectedRows = tableDescriptor.table.getSelectedRowModel().rows;
    if (selectedRows.length === 0) {
      return;
    }
    setIsActionMenuOpen(false);

    const contractIds: string[] = selectedRows.map((row) => row.original.id);
    let reqBody: JsonObject;
    let apiUrl: string;
    let method: Omit<HTTP_METHOD, "HEAD" | "OPTIONS" | "PATCH">;

    switch (action) {
      case "approve":
        reqBody = {
          contract: contractIds,
          remarks: `${contractIds.length} contract(s) approved successfully!`,
        };
        apiUrl = makeInternalRegistryAPIwithParams(InternalApiIdentifierMap.EVENT, "service", "commence");
        method = "POST";
        break;
      case "resubmit":
        reqBody = {
          contract: contractIds,
        };
        apiUrl = makeInternalRegistryAPIwithParams(InternalApiIdentifierMap.EVENT, "draft", "reset");
        method = "PUT";
        break;
      default:
        throw new Error("Invalid action");
    }
    startLoading();
    const responseBody: AgentResponseBody = await queryInternalApi(apiUrl, method, JSON.stringify(reqBody));
    stopLoading();
    toast(
      responseBody?.data?.message || responseBody?.error?.message,
      responseBody?.error ? "error" : "success"
    );

    if (!responseBody?.error) {
      // Clear selection and refresh table
      tableDescriptor.table.resetRowSelection();
      props.triggerRefresh();
    }
  };

  const handleBulkDispatch = async (): Promise<void> => {
    const tasks: RegistryTaskOption[] = tableDescriptor.table.getSelectedRowModel().rows.map((row) => ({
      id: getId(row.original.event_id),
      contract: row.original.id,
      date: row.original.date,
    }));

    if (lifecycleStage === LifecycleStageMap.PLANNER && Object.keys(tableDescriptor.dirtyTasks).length > 0) {
      setIsOpeningBulkDispatch(true);
      try {
        if (!await tableDescriptor.saveTaskOrder()) {
          return;
        }
      } finally {
        setIsOpeningBulkDispatch(false);
      }
    }

    setIsActionMenuOpen(false);
    browserStorageManager.clear();
    browserStorageManager.set(FormTypeMap.MASS_EDIT, JSON.stringify(tasks));
    resetFormSession();
    navigateToDrawer(Routes.REGISTRY_TASK, `${FormTypeMap.DISPATCH}?id=${BULK_IDENTIFIER}`);
  };

  return (
    <tr className="border-b border-border text-left bg-background text-foreground">
      {tableDescriptor.table.getRowModel().rows.length > 0 && (
        <TableCell className="w-1/10 sticky left-0 z-sticky-cell bg-background">
          <div className="flex justify-end items-center rounded-md gap-2">
            {(numberOfSelectedRows > 0 &&
              (lifecycleStage != LifecycleStageMap.PLANNER || !tableDescriptor.isBulkDispatchEdit)) && (
                <PopoverActionButton
                  placement="bottom-start"
                  leftIcon={isActionMenuOpen ? ChevronUp : ChevronDown}
                  variant="ghost"
                  size="icon"
                  tooltipText={dict.title.bulkActions}
                  isOpen={isActionMenuOpen}
                  setIsOpen={setIsActionMenuOpen}
                  aria-label={dict.title.bulkActions}
                >
                  <div className="flex flex-col items-start space-y-3">
                    {
                      tableDescriptor.isBulkDispatchEdit && <Button
                        leftIcon={ClipboardPlus}
                        label={dict.action.dispatch}
                        variant="ghost"
                        disabled={isLoading}
                        onClick={async () => {
                          setIsActionMenuOpen(false);
                          await onBulkEditSubmit();
                          tableDescriptor.setIsBulkDispatchEdit(false);
                          props.triggerRefresh();
                        }}
                      />
                    }
                    {lifecycleStage === LifecycleStageMap.PENDING && (
                      <>
                        <Button
                          leftIcon={Check}
                          label={dict.action.approve}
                          variant="ghost"
                          disabled={isLoading}
                          onClick={() => handleBulkAction("approve")}
                        />
                        {hasAmendedStatus && (
                          <Button
                            leftIcon={CircleCheckBig}
                            label={dict.action.resubmit}
                            variant="ghost"
                            disabled={isLoading}
                            onClick={() => handleBulkAction("resubmit")}
                          />
                        )}
                      </>
                    )}
                    {(lifecycleStage === LifecycleStageMap.OUTSTANDING || lifecycleStage === LifecycleStageMap.SCHEDULED ||
                      (lifecycleStage === LifecycleStageMap.PLANNER && isPermitted("operation")))
                      && !tableDescriptor.isBulkDispatchEdit && (
                        <Button
                          leftIcon={ClipboardPlus}
                          label={dict.action.dispatch}
                          variant="ghost"
                          disabled={isLoading || isOpeningBulkDispatch}
                          onClick={handleBulkDispatch}
                        />
                      )}
                    {lifecycleStage != LifecycleStageMap.PLANNER &&
                      !tableDescriptor.isBulkDispatchEdit && bulkExportOptions.length > 0 && (
                        <FileDownloadButtons
                          targetId={tableDescriptor.table.getSelectedRowModel().rows.map((row) =>
                            getRowRecordId(row.original))}
                          exportOptions={bulkExportOptions}
                          variant="ghost"
                          disabled={isLoading}
                          onComplete={() => setIsActionMenuOpen(false)}
                        />
                      )}
                    {lifecycleStage != LifecycleStageMap.PLANNER &&
                      isPermitted("draftTemplate") && !tableDescriptor.isBulkDispatchEdit && (
                        <DraftTemplateButton
                          rowId={tableDescriptor.table.getSelectedRowModel().rows.map((row) => row.original.id)}
                          recordType={recordType}
                          triggerRefresh={props.triggerRefresh}
                          resetRowSelection={tableDescriptor.table.resetRowSelection}
                          additionalAction={() => setIsActionMenuOpen(false)}
                        />
                      )}
                  </div>
                </PopoverActionButton>
              )}
            {isBulkActionPermitted && !tableDescriptor.isBulkDispatchEdit && (
              <Checkbox
                aria-label={dict.action.selectAll}
                disabled={isLoading}
                className="w-4 h-4 mx-4 cursor-pointer"
                checked={tableDescriptor.table.getIsAllPageRowsSelected()}
                handleChange={(checked) => {
                  tableDescriptor.table.getRowModel().rows.forEach((row) => {
                    if (lifecycleStage == LifecycleStageMap.BILLABLE) {
                      const eventId: string = getId(row.getValue("event_id"));
                      tableDescriptor.setSelectedRows(eventId, !checked);
                    }
                    row.toggleSelected(checked);
                  });
                }}
              />
            )}
          </div>
        </TableCell>
      )}
      {props.headers.map((header, index) => {
        const colDef: EnhancedColumnDef<FieldValues, typeof semanticTableFeatures> = header.column.columnDef as unknown as EnhancedColumnDef<FieldValues, typeof semanticTableFeatures>;
        return (
          <HeaderCell
            key={header.id + index}
            type={recordType}
            table={tableDescriptor.table}
            header={header}
            lifecycleStage={lifecycleStage}
            selectedDate={props.selectedDate}
            filters={tableDescriptor.filters}
            isEditable={tableDescriptor.isBulkDispatchEdit && colDef.stage === FormTypeMap.DISPATCH}
            disableSort={!header.column.getCanSort() || colDef.dataType == "array" || colDef.dataType == "virtual" || colDef.dataType == FLAG_KEY || lifecycleStage == LifecycleStageMap.PLANNER}
            disableFilter={!header.column.getCanFilter() || colDef.dataType == "array" || colDef.dataType == "virtual" || colDef.dataType == FLAG_KEY ||
              (lifecycleStage == LifecycleStageMap.BILLABLE && header.id == props.accountType) || lifecycleStage == LifecycleStageMap.PLANNER}
          />
        );
      })}
    </tr>
  );
}
