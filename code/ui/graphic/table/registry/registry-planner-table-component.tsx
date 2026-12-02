"use client";

import { TableDescriptor, useSemanticTable } from "@/hooks/table/useSemanticTable";
import { TableScrollDescriptor, useTableScroll } from "@/hooks/table/useTableScroll";
import { useDictionary } from "@/hooks/useDictionary";
import useOperationStatus from "@/hooks/useOperationStatus";
import { Dictionary } from "@/types/dictionary";
import { LifecycleStageMap } from "@/types/form";
import { TableColumnOption } from "@/types/settings";
import { TableDensityMap } from "@/types/table";
import ReturnButton from "@/ui/interaction/action/redirect/return-button";
import Button from "@/ui/interaction/button";
import DateInput from "@/ui/interaction/input/date/date-input";
import {
  getNormalizedDate
} from "@/utils/client-utils";
import { DATE_KEY } from "@/utils/constants";
import { ArrowLeft, Pencil, PencilOff, RefreshCw, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { DateRange } from "react-day-picker";
import ColumnToggle from "../action/column-toggle";
import TableSkeleton from "../skeleton/table-skeleton";
import RegistryTable from "./registry-table";
import ConditionalFormatPresetSelector from "../action/conditional-format-preset-selector";

interface RegistryPlannerTableComponentProps {
  entityType: string;
  tableColumnOptions: TableColumnOption[];
}

/**
 * This component renders a registry table for the specified entity to plan the daily tasks.
 *
 * @param {string} entityType Type of entity for rendering.
 * @param {TableColumnOption[]} tableColumnOptions Configuration for table column options.
 */
export default function RegistryPlannerTableComponent(
  props: Readonly<RegistryPlannerTableComponentProps>
) {
  const dict: Dictionary = useDictionary();
  const { refreshId, refreshFlag, triggerRefresh } = useOperationStatus();

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedDateRange, setSelectedDateRange] = useState<DateRange>({ from: selectedDate, to: selectedDate, });

  const tableDescriptor: TableDescriptor = useSemanticTable(
    props.entityType,
    refreshId,
    LifecycleStageMap.PLANNER,
    props.tableColumnOptions,
    null,
    selectedDateRange,
  );

  const tableScrollDescriptor: TableScrollDescriptor = useTableScroll();

  useEffect(() => {
    // Trigger refresh when back navigation occurs
    const handleHistoryChange = () => {
      triggerRefresh();
      tableDescriptor.table.resetRowSelection();
    };
    window.addEventListener("popstate", handleHistoryChange);
    return () => {
      window.removeEventListener("popstate", handleHistoryChange);
    };
  }, [tableDescriptor.table, triggerRefresh]);

  useEffect(() => {
    setSelectedDateRange({ from: selectedDate, to: selectedDate, });
    tableDescriptor.resetOrder();
    tableDescriptor.table.setColumnFilters([{
      id: DATE_KEY,
      value: {
        isIncluded: true,
        values: [`${getNormalizedDate(selectedDate)}..${getNormalizedDate(selectedDate)}`]
      }
    }])
  }, [tableDescriptor.table, selectedDate]);

  return (
    <div className="bg-muted py-4 px-2 md:py-2.5 md:px-8 flex flex-col md:h-full md:min-h-0">
      <div className="flex flex-wrap items-center gap-1 py-2">
        <div className="flex items-end gap-2 mr-auto">
          <ReturnButton
            leftIcon={ArrowLeft}
            size="icon"
            aria-label={dict.action.return}
            tooltipText={dict.action.return}
            variant="outline"
          />
          <DateInput
            mode="single"
            variant="info_banner"
            ariaLabel={dict.nav.title.tasks}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
          />
        </div>
        <div className="contents sm:flex justify-end items-end gap-1">
          {tableDescriptor.initialInstances.length > 0 && <div className="order-last w-full sm:order-0 sm:w-auto">
            <ColumnToggle
              columns={tableDescriptor.table.getAllLeafColumns()}
            />
          </div>}
          <Button
            leftIcon={Save}
            label={dict.action.save}
            onClick={() => {
              tableDescriptor.onSyncTasks();
            }}
            tooltipText={dict.action.save}
          />
          <Button
            size="icon"
            leftIcon={tableDescriptor.isBulkDispatchEdit ? PencilOff : Pencil}
            onClick={() => {
              tableDescriptor.table.resetRowSelection();
              tableDescriptor.setIsBulkDispatchEdit(!tableDescriptor.isBulkDispatchEdit);
              if (tableDescriptor.isBulkDispatchEdit) {
                triggerRefresh();
              }
            }}
            tooltipText={dict.action.bulkAssign}
            aria-label={dict.action.bulkAssign}
            variant="outline"
          />
          <ConditionalFormatPresetSelector
            subject={LifecycleStageMap.OUTSTANDING}
            conditionalFormatPresets={tableDescriptor.conditionalFormatPresets}
            currentConditionalFormatPreset={tableDescriptor.currentConditionalFormatPreset}
            updateCurrentConditionalFormatPreset={tableDescriptor.updateCurrentConditionalFormatPreset}
          />
          <Button
            size="icon"
            leftIcon={RefreshCw}
            variant="outline"
            tooltipText={dict.action.refresh}
            aria-label={dict.action.refresh}
            onClick={() => {
              tableDescriptor.resetRowSelection();
              tableDescriptor.resetOrder();
              triggerRefresh();
            }}
          />
        </div>
      </div>

      {refreshFlag || tableDescriptor.isLoading ? (
        <TableSkeleton />
      ) : (
        <RegistryTable
          recordType={props.entityType}
          exports={[]}
          lifecycleStage={LifecycleStageMap.PLANNER}
          tableDensity={TableDensityMap.COMPACT}
          disableRowAction={true}
          selectedDate={selectedDateRange}
          tableDescriptor={tableDescriptor}
          triggerRefresh={triggerRefresh}
          accountType={""}
          tableScrollDescriptor={tableScrollDescriptor}
        />
      )}
    </div>
  );
}
