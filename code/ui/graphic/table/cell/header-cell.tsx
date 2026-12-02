import useTableSession from "@/hooks/table/useTableSession";
import { useDictionary } from "@/hooks/useDictionary";
import { Dictionary } from "@/types/dictionary";
import { ColumnFilter, flexRender, Header, Table } from "@tanstack/react-table";
import { FieldValues } from "react-hook-form";

import { SemanticTableInstance } from "@/hooks/table/useSemanticTable";
import { LifecycleStage } from "@/types/form";
import { ColFilterValues, TableCellTagMap } from "@/types/table";
import RegistryFilter from "@/ui/container/registry-filter";
import PopoverActionButton from "@/ui/interaction/action/popover/popover-button";
import Tooltip from "@/ui/interaction/tooltip/tooltip";
import { interpolate } from "@/utils/client-utils";
import { ArrowDown, ArrowUp, ListFilter } from "lucide-react";
import { useState } from "react";
import { DateRange } from "react-day-picker";
import { EnhancedColumnDef, semanticTableFeatures } from "../registry/registry-table-utils";
import TableCell from "./table-cell";

interface HeaderCellProps {
  type: string;
  table: SemanticTableInstance;
  header: Header<typeof semanticTableFeatures, FieldValues, unknown>;
  lifecycleStage: LifecycleStage;
  selectedDate: DateRange;
  isEditable: boolean;
  disableFilter: boolean;
  disableSort: boolean;
  filters: ColumnFilter[];
}

/**
 * This component renders a header cell for the table.
 *
 * @param {string} type The entity type to query for.
 * @param {Table<FieldValues>} table Tanstack table object.
 * @param { Header} header The header object in Tanstack for further interactions.
 * @param {LifecycleStage} lifecycleStage The current stage of a contract lifecycle to display.
 * @param {DateRange} selectedDate The currently selected date.
 * @param {boolean} isEditable Determines if the cell is editable.
 * @param {boolean} disableFilter Disables the filters when set to true.
 * @param {boolean} disableSort Disables sorting when set to true.
 * @param {ColumnFilter[]} filters Filter state for the entire table.
 */
export default function HeaderCell(props: Readonly<HeaderCellProps>) {
  const dict: Dictionary = useDictionary();
  const { tableScrollDescriptor, tableDescriptor } = useTableSession();
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);
  const isActiveFilter: boolean = props.header.column.getFilterValue() !== undefined &&
    (props.header.column.getFilterValue() as ColFilterValues)?.values?.length > 0;

  return (
    <TableCell
      as={TableCellTagMap.TH}
      width={props.header.getSize()}
      className={`${props.isEditable ? "bg-success-background text-success-foreground" : ""} 
      font-semibold text-left border-b border-border`}
    >
      {props.header.isPlaceholder ? null : (
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Tooltip text={dict.message.sort} disabled={props.disableSort} side="top" align="start">
              <div
                className={`flex items-center gap-2 ${props.disableSort ? "select-none" : "cursor-pointer"}`}
                onClick={!props.disableSort ? (event) => {
                  props.header.column.getToggleSortingHandler()?.(event);
                  tableScrollDescriptor.scrollToTop();
                  tableDescriptor.resetOrder();
                  tableDescriptor.resetRowSelection();
                } : undefined}
                aria-label={props.header.column.columnDef.header as string}
              >
                {flexRender(
                  props.header.column.columnDef.header,
                  props.header.getContext()
                )}
                {!props.disableSort && ({
                  asc: (
                    <ArrowUp className="size-5" aria-hidden />
                  ),
                  desc: (
                    <ArrowDown className="size-5" aria-hidden />
                  ),
                }[props.header.column.getIsSorted() as string] ?? null)}
              </div>
            </Tooltip>
            {!props.disableFilter && <PopoverActionButton
              placement="bottom-start"
              leftIcon={ListFilter}
              variant={isActiveFilter ? "secondary" : "ghost"}
              tooltipText={dict.action.filter}
              tooltipSide="top"
              tooltipAlign="center"
              size="icon"
              className="ml-2"
              aria-label={interpolate(dict.action.filterBy, props.header.column.columnDef.header as string)}
              aria-selected={isActiveFilter}
              isOpen={showFilterDropdown}
              setIsOpen={setShowFilterDropdown}
              onClick={(event) => {
                event.stopPropagation();
                setShowFilterDropdown(!showFilterDropdown);
              }}
            >
              <RegistryFilter
                type={props.type}
                field={props.header.id}
                fieldType={(props.header.column.columnDef as EnhancedColumnDef<FieldValues>)?.dataType}
                lifecycleStage={props.lifecycleStage}
                selectedDate={props.selectedDate}
                filters={props.filters}
                onSubmission={(selectedOptions: string[], isIncluded: boolean = true) => {
                  props.header.column.setFilterValue({
                    isIncluded,
                    values: selectedOptions,
                  });
                  tableDescriptor.resetRowSelection();
                  props.table.resetPageIndex();
                  tableScrollDescriptor.scrollToTop();
                  tableDescriptor.resetOrder();
                }
                } />
            </PopoverActionButton>
            }
          </div>
        </div>
      )}
    </TableCell>
  );
}
