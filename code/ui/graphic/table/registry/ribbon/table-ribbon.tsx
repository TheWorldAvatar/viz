"use client";

import { usePermissionGuard } from "@/hooks/auth/usePermissionGuard";
import { useDrawerNavigation } from "@/hooks/drawer/useDrawerNavigation";
import { TableDescriptor } from "@/hooks/table/useSemanticTable";
import { TableScrollDescriptor } from "@/hooks/table/useTableScroll";
import { useDictionary } from "@/hooks/useDictionary";
import useOperationStatus from "@/hooks/useOperationStatus";
import { Routes, getRoute } from "@/io/config/routes";
import { browserStorageManager } from "@/state/browser-storage-manager";
import { Dictionary } from "@/types/dictionary";
import { LifecycleStage, LifecycleStageMap, RegistryFieldValues } from "@/types/form";
import { DownloadButton } from "@/ui/interaction/action/download/download";
import RedirectButton from "@/ui/interaction/action/redirect/redirect-button";
import Button from "@/ui/interaction/button";
import DateInput from "@/ui/interaction/input/date/date-input";
import { buildUrl, interpolate } from "@/utils/client-utils";
import { Archive, ArrowUpDown, CalendarCheck2, CalendarX, CircleCheck, CircleDollarSign, CircleEllipsis, ClipboardList, Clock, Pencil, PencilOff, Plus, Receipt, RefreshCw, Truck, Wallet } from "lucide-react";
import React from "react";
import { DateRange } from "react-day-picker";
import ClearAllFiltersButton from "../../action/clear-all-filters-button";
import ColumnToggle from "../../action/column-toggle";
import ConditionalFormatPresetSelector from "../../action/conditional-format-preset-selector";
import { getDisabledDates } from "../registry-table-utils";

interface TableRibbonProps {
  path: string;
  entityType: string;
  disableDateFilter: boolean;
  selectedDate: DateRange;
  lifecycleStage: LifecycleStage;
  instances: RegistryFieldValues[];
  setSelectedDate: React.Dispatch<React.SetStateAction<DateRange>>;
  triggerRefresh: () => void;
  tableDescriptor: TableDescriptor;
  tableScrollDescriptor: TableScrollDescriptor
  message?: string;
  dragSync?: boolean;
}

/**
 * Renders a ribbon for the view page
 *
 * @param {string} path The current path name after the last /.
 * @param {string} entityType The type of entity.
 * @param {boolean} disableDateFilter Indicates if the date filter should be disabled.
 * @param {DateRange} selectedDate The selected date range object with 'from' and 'to' date strings.
 * @param {LifecycleStage} lifecycleStage The current stage of a contract lifecycle to display.
 * @param {RegistryFieldValues[]} instances The target instances to export into csv.
 * @param setSelectedDate A dispatch method to update selected date range.
 * @param triggerRefresh Method to trigger refresh.
 * @param {TableDescriptor} tableDescriptor A descriptor containing the required table functionalities and data.
 * @param {TableScrollDescriptor} tableScrollDescriptor A descriptor containing the required table scroll functionalities.
 * @param {boolean} dragSync Optional flag to enable the drag sync UI.
 * @param {string} message Optional value to display a user-defined message at the table ribbon.
 */
export default function TableRibbon(props: Readonly<TableRibbonProps>) {
  const dict: Dictionary = useDictionary();
  const isPermitted = usePermissionGuard();
  const { navigateToDrawer } = useDrawerNavigation();
  const { resetFormSession } = useOperationStatus();
  const isContractRegistry: boolean = props.lifecycleStage === LifecycleStageMap.PENDING ||
    props.lifecycleStage === LifecycleStageMap.ACTIVE ||
    props.lifecycleStage === LifecycleStageMap.ARCHIVE;
  const isTaskRegistry: boolean = props.lifecycleStage === LifecycleStageMap.OUTSTANDING ||
    props.lifecycleStage === LifecycleStageMap.SCHEDULED ||
    props.lifecycleStage === LifecycleStageMap.CLOSED;
  const isBillingStage: boolean = props.lifecycleStage === LifecycleStageMap.ACCOUNT ||
    props.lifecycleStage === LifecycleStageMap.PRICING ||
    props.lifecycleStage === LifecycleStageMap.INVOICE;

  const triggerRefresh: React.MouseEventHandler<HTMLButtonElement> = () => {
    props.triggerRefresh();
  };

  return (
    <div className="flex flex-col py-1 md:py-2 fade-in-on-motion">
      {props.lifecycleStage !== LifecycleStageMap.GENERAL && isPermitted("registryFullAccess") &&
        (<div className="flex justify-between items-center flex-wrap gap-2 md:gap-0">
          <div className={`bg-ring w-full sm:max-w-fit rounded-lg p-1 sm:p-1.5 border border-border grid ${isBillingStage ? "grid-cols-3" : "grid-cols-2"} gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-4`}>
            {!isBillingStage && (
              <RedirectButton
                label={dict.nav.title.jobs}
                leftIcon={Truck}
                hasMobileIcon={false}
                url={`${getRoute(dict.lang, Routes.REGISTRY_GENERAL)}/${props.entityType}`}
                variant={
                  props.lifecycleStage == LifecycleStageMap.PENDING ||
                    props.lifecycleStage == LifecycleStageMap.ACTIVE ||
                    props.lifecycleStage == LifecycleStageMap.ARCHIVE
                    ? "active"
                    : "ghost"
                }
                className="w-full sm:w-auto py-3 sm:py-2 text-sm font-medium"
              />
            )}
            {!isBillingStage && (
              <RedirectButton
                label={dict.nav.title.tasks}
                leftIcon={ClipboardList}
                hasMobileIcon={false}
                url={getRoute(dict.lang, Routes.REGISTRY_TASK_OUTSTANDING)}
                variant={
                  props.lifecycleStage == LifecycleStageMap.OUTSTANDING ||
                    props.lifecycleStage == LifecycleStageMap.SCHEDULED ||
                    props.lifecycleStage == LifecycleStageMap.CLOSED
                    ? "active"
                    : "ghost"
                }
                className="w-full sm:w-auto py-3 sm:py-2 text-sm font-medium"
              />
            )}
            {(isBillingStage) && isPermitted("invoice") && (<>
              <RedirectButton
                label={dict.nav.title.accounts}
                leftIcon={Wallet}
                hasMobileIcon={false}
                url={getRoute(dict.lang, Routes.BILLING_ACCOUNTS)}
                variant={
                  props.lifecycleStage === LifecycleStageMap.ACCOUNT ? "active" : "ghost"
                }
                className="w-full sm:w-auto py-3 sm:py-2 text-sm font-medium"
              />
              <RedirectButton
                label={dict.nav.title.pricing}
                leftIcon={CircleDollarSign}
                hasMobileIcon={false}
                url={getRoute(dict.lang, Routes.BILLING_PRICING_MODELS)}
                variant={
                  props.lifecycleStage === LifecycleStageMap.PRICING ? "active" : "ghost"
                }
                className="w-full sm:w-auto py-3 sm:py-2 text-sm font-medium"
              />
              <RedirectButton
                label={dict.nav.title.invoice}
                leftIcon={Receipt}
                hasMobileIcon={false}
                url={getRoute(dict.lang, Routes.BILLING_INVOICE)}
                variant={
                  props.lifecycleStage === LifecycleStageMap.INVOICE ? "active" : "ghost"
                }
                className="w-full sm:w-auto py-3 sm:py-2 text-sm font-medium"
              />
            </>
            )}
          </div>
        </div>
        )}
      <div className="flex justify-between items-end md:gap-2 lg:gap-0 mt-2 flex-wrap">
        {(props.lifecycleStage === LifecycleStageMap.GENERAL || isBillingStage) &&
          <p className="max-w-4xl border-l-4 border-primary pl-3 mb-4">{props.message}</p>}
        {isPermitted("registryFullAccess") && (isContractRegistry || isTaskRegistry) &&
          <div className={`flex flex-wrap sm:flex-nowrap bg-ring rounded-lg border border-border divide-x divide-border`}>
            {isContractRegistry && <RedirectButton
              label={dict.nav.title.pending}
              leftIcon={CalendarCheck2}
              hasMobileIcon={false}
              url={`${getRoute(dict.lang, Routes.REGISTRY_GENERAL)}/${props.entityType}`}
              variant={
                props.lifecycleStage == LifecycleStageMap.PENDING ? "active" : "ghost"
              }
              className="text-sm rounded-l-lg rounded-r-none border-0"
            />}
            {isContractRegistry && <RedirectButton
              label={dict.nav.title.active}
              leftIcon={CircleCheck}
              hasMobileIcon={false}
              url={`${getRoute(dict.lang, Routes.REGISTRY_GENERAL)}/active/${props.entityType}`}
              variant={
                props.lifecycleStage == LifecycleStageMap.ACTIVE ? "active" : "ghost"
              }
              className="text-sm rounded-none border-0"
            />}
            {isContractRegistry && <RedirectButton
              label={dict.nav.title.archive}
              leftIcon={Archive}
              hasMobileIcon={false}
              url={`${getRoute(dict.lang, Routes.REGISTRY_GENERAL)}/archive/${props.entityType}`}
              variant={
                props.lifecycleStage == LifecycleStageMap.ARCHIVE ? "active" : "ghost"
              }
              className="text-sm rounded-r-lg rounded-l-none border-0"
            />}
            {isTaskRegistry && <RedirectButton
              label={dict.nav.title.outstanding}
              leftIcon={CircleEllipsis}
              hasMobileIcon={false}
              url={getRoute(dict.lang, Routes.REGISTRY_TASK_OUTSTANDING)}
              variant={
                props.lifecycleStage == LifecycleStageMap.OUTSTANDING ? "active" : "ghost"
              }
              className="text-sm rounded-l-lg rounded-r-none border-0"
            />}
            {isTaskRegistry && <RedirectButton
              label={dict.nav.title.scheduled}
              leftIcon={Clock}
              hasMobileIcon={false}
              url={getRoute(dict.lang, Routes.REGISTRY_TASK_SCHEDULED)}
              variant={
                props.lifecycleStage == LifecycleStageMap.SCHEDULED ? "active" : "ghost"
              }
              className="text-sm rounded-none border-0"
            />}
            {isTaskRegistry && <RedirectButton
              label={dict.nav.title.closed}
              leftIcon={CalendarX}
              hasMobileIcon={false}
              url={getRoute(dict.lang, Routes.REGISTRY_TASK_CLOSED)}
              variant={
                props.lifecycleStage == LifecycleStageMap.CLOSED ? "active" : "ghost"
              }
              className="text-sm rounded-r-lg rounded-l-none border-0"
            />}
          </div>
        }
        <div className="flex items-end flex-wrap gap-2 mt-2 md:mt-0">
          {(props.lifecycleStage == LifecycleStageMap.SCHEDULED ||
            (props.lifecycleStage == LifecycleStageMap.CLOSED && !props.disableDateFilter)) && (
              <DateInput
                mode="range"
                variant="info_banner"
                ariaLabel={dict.nav.title.tasks}
                selectedDate={props.selectedDate}
                setSelectedDateRange={props.setSelectedDate}
                disabledDates={getDisabledDates(props.lifecycleStage)}
              />
            )}
          {(props.lifecycleStage == LifecycleStageMap.PENDING ||
            props.lifecycleStage == LifecycleStageMap.GENERAL ||
            props.lifecycleStage === LifecycleStageMap.ACCOUNT ||
            props.lifecycleStage === LifecycleStageMap.INVOICE ||
            props.lifecycleStage === LifecycleStageMap.PRICING) && (
              <Button
                leftIcon={Plus}
                size="icon"
                aria-label={props.lifecycleStage === LifecycleStageMap.INVOICE ? dict.action.addInvoice :
                  interpolate(dict.action.addItem, props.entityType.replace("_", " "))}
                tooltipText={props.lifecycleStage === LifecycleStageMap.INVOICE ? dict.action.addInvoice :
                  interpolate(dict.action.addItem, props.entityType.replace("_", " "))}
                onClick={() => {
                  browserStorageManager.clear();
                  resetFormSession();
                  if (props.lifecycleStage === LifecycleStageMap.INVOICE) {
                    window.location.href = buildUrl(getRoute(dict.lang, Routes.REGISTRY_ADD), LifecycleStageMap.INVOICE);
                  } else {
                    navigateToDrawer(Routes.REGISTRY_ADD,
                      ...(props.lifecycleStage === LifecycleStageMap.ACCOUNT ||
                        props.lifecycleStage === LifecycleStageMap.PRICING ? [props.lifecycleStage] : []),
                      props.entityType
                    )
                  }
                }}
              />
            )}
          {props.instances.length > 0 && (
            <div className="order-last w-full sm:order-0 sm:w-auto">
              <ColumnToggle
                columns={props.tableDescriptor.table.getAllLeafColumns()}
              />
            </div>
          )}
          <ClearAllFiltersButton
            tableDescriptor={props.tableDescriptor}
            tableScrollDescriptor={props.tableScrollDescriptor}
            disabled={props.tableDescriptor.filters.every((filter) => (filter?.value as string[])?.length == 0)}
          />
          <Button
            leftIcon={ArrowUpDown}
            aria-label={dict.action.resetOrder}
            disabled={props.tableDescriptor.hasUpdatedOrder}
            size="icon"
            onClick={() => {
              props.tableDescriptor.resetOrder();
              props.triggerRefresh();
            }}
            tooltipText={dict.action.resetOrder}
            variant="destructive"
          />
          <ConditionalFormatPresetSelector
            subject={props.lifecycleStage != LifecycleStageMap.GENERAL ? props.lifecycleStage : props.entityType}
            conditionalFormatPresets={props.tableDescriptor.conditionalFormatPresets}
            currentConditionalFormatPreset={props.tableDescriptor.currentConditionalFormatPreset}
            updateCurrentConditionalFormatPreset={props.tableDescriptor.updateCurrentConditionalFormatPreset}
          />
          {isPermitted("operation") &&
            (props.lifecycleStage == LifecycleStageMap.OUTSTANDING ||
              props.lifecycleStage == LifecycleStageMap.SCHEDULED) && props.dragSync && (
              <RedirectButton
                url={getRoute(dict.lang, Routes.REGISTRY_TASK_PLANNER)}
                leftIcon={CalendarCheck2}
                size="icon"
                aria-label={dict.nav.tooltip.dailyPlanner}
                tooltipText={dict.nav.tooltip.dailyPlanner}
                variant="outline"
              />
            )}
          {isPermitted("operation") && (props.lifecycleStage == LifecycleStageMap.OUTSTANDING ||
            props.lifecycleStage == LifecycleStageMap.SCHEDULED) &&
            <Button
              size="icon"
              leftIcon={props.tableDescriptor.isBulkDispatchEdit ? PencilOff : Pencil}
              onClick={() => {
                props.tableDescriptor.table.resetRowSelection();
                props.tableDescriptor.setIsBulkDispatchEdit(!props.tableDescriptor.isBulkDispatchEdit);
                if (props.tableDescriptor.isBulkDispatchEdit) {
                  props.triggerRefresh();
                }
              }}
              tooltipText={dict.action.bulkAssign}
              aria-label={dict.action.bulkAssign}
              variant="outline"
            />}
          {isPermitted("export") && <DownloadButton instances={props.instances} />}
          <Button
            size="icon"
            leftIcon={RefreshCw}
            variant="outline"
            tooltipText={dict.action.refresh}
            aria-label={dict.action.refresh}
            onClick={triggerRefresh}
          />
        </div>
      </div>
    </div>
  );
}
