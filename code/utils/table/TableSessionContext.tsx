"use client"

import { TableDescriptor } from '@/hooks/table/useSemanticTable';
import { TableScrollDescriptor } from '@/hooks/table/useTableScroll';
import { useDictionary } from '@/hooks/useDictionary';
import useOperationStatus from '@/hooks/useOperationStatus';
import { AgentResponseBody, InternalApiIdentifierMap } from '@/types/backend-agent';
import { Dictionary } from '@/types/dictionary';
import { FormTypeMap, LifecycleStage } from '@/types/form';
import { RegistryExportSettings } from '@/types/settings';
import { TableDensity, TableDensityMap } from '@/types/table';
import { TableRowHandle } from '@/ui/graphic/table/row/table-row';
import { toast } from '@/ui/interaction/action/toast/toast';
import HistoryModal from '@/ui/interaction/modal/history-modal';
import React, { createContext, RefObject, useEffect, useState } from 'react';
import { FieldValues } from 'react-hook-form';
import { makeInternalRegistryAPIwithParams, queryInternalApi } from '../internal-api-services';

export interface TableSessionState {
    activeRowId: string;
    activeCutRowId: string;
    recordType: string;
    exports: RegistryExportSettings[];
    lifecycleStage: LifecycleStage;
    tableDescriptor: TableDescriptor;
    tableScrollDescriptor: TableScrollDescriptor
    rowRefs: RefObject<TableRowHandle[]>;
    addEntity: string;
    allowTaskPrioritisation: boolean;
    pricingType: string;
    tableDensity: TableDensity;
    setActiveRowId: React.Dispatch<React.SetStateAction<string>>;
    setActiveCutRowId: React.Dispatch<React.SetStateAction<string>>;
    setHistoryId: React.Dispatch<React.SetStateAction<string>>;
    setIsOpenHistoryModal: React.Dispatch<React.SetStateAction<boolean>>;
    onBulkEditSubmit: () => void;
}

export const TableSessionContext = createContext<TableSessionState>(null);

export const TableSessionContextProvider = ({
    recordType,
    exports,
    lifecycleStage,
    tableDescriptor,
    tableScrollDescriptor,
    rowRefs,
    triggerRefresh,
    addEntity,
    allowTaskPrioritisation = false,
    pricingType,
    tableDensity = TableDensityMap.DEFAULT,
    children,
}: {
    recordType: string;
    exports: RegistryExportSettings[];
    lifecycleStage: LifecycleStage;
    tableDescriptor: TableDescriptor;
    tableScrollDescriptor: TableScrollDescriptor
    rowRefs: RefObject<TableRowHandle[]>;
    triggerRefresh: () => void;
    addEntity?: string;
    allowTaskPrioritisation?: boolean;
    pricingType?: string;
    tableDensity?: TableDensity;
    children: React.ReactNode;
}) => {
    const [isOpenHistoryModal, setIsOpenHistoryModal] = useState<boolean>(false);
    const [historyId, setHistoryId] = useState<string>("");
    const [activeRowId, setActiveRowId] = useState<string>("");
    const [activeCutRowId, setActiveCutRowId] = useState<string | null>(null);

    const dict: Dictionary = useDictionary();
    const { startLoading, stopLoading } = useOperationStatus();
    const onBulkEditSubmit = async () => {
        startLoading();
        const allData: FieldValues[] = rowRefs.current
            .filter(row => !!row && Object.keys(row.getRowData()).length > 0)
            .map(row => row.getRowData());
        const response: AgentResponseBody = await queryInternalApi(
            makeInternalRegistryAPIwithParams(InternalApiIdentifierMap.EVENT, "service", FormTypeMap.MASS_EDIT),
            "PUT",
            JSON.stringify({ items: allData })
        );
        stopLoading();
        toast(
            response?.data?.message || response?.error?.message,
            response?.error ? "error" : "success"
        );
    };

    useEffect(() => {
        const startBulkEditSubmit = async () => {
            await onBulkEditSubmit();
        }

        if (tableDescriptor.triggerBulkEdit && tableDescriptor.isBulkDispatchEdit && rowRefs.current
            .filter(row => !!row && Object.keys(row.getRowData()).length > 0)
            .length > 0) {
            startBulkEditSubmit();
            triggerRefresh();
            tableDescriptor.table.resetRowSelection();
        } else if (tableDescriptor.triggerBulkEdit) {
            triggerRefresh();
            toast(dict.message.syncSuccess, "success");
        }
        tableDescriptor.setTriggerBulkEdit(false);
    }, [tableDescriptor.triggerBulkEdit])

    return (
        <TableSessionContext.Provider value={{ activeRowId, activeCutRowId, recordType, exports, lifecycleStage, tableDescriptor, tableScrollDescriptor, rowRefs, addEntity, allowTaskPrioritisation, pricingType, tableDensity, setActiveRowId, setActiveCutRowId, setHistoryId, setIsOpenHistoryModal, onBulkEditSubmit }}>
            {children}
            {isOpenHistoryModal && historyId != "" &&
                <HistoryModal
                    id={historyId}
                    entityType={recordType}
                    lifecycleStage={lifecycleStage}
                    isOpen={isOpenHistoryModal}
                    setIsOpen={setIsOpenHistoryModal}
                />}
        </TableSessionContext.Provider>
    );
}
