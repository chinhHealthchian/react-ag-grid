import { useCallback, useEffect, useMemo, useState } from "react";
import type { BodyScrollEvent, ColDef } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import "./App.css";

type SalesRecord = {
  id: number;
  customer: string;
  region: string;
  status: string;
  orders: number;
  revenue: number;
  satisfaction: number;
  lastContact: string;
  contactOwner: string;
  followUp: string;
  priority: string;
};

const REGIONS = ["North", "South", "East", "West"];
const STATUSES = ["New", "In Progress", "Escalated", "Closed"];
const OWNERS = ["Alex", "Sam", "Jordan", "Taylor", "Morgan", "Quinn"];
const PRIORITIES = ["Low", "Medium", "High"];

const buildDataset = (size: number): SalesRecord[] => {
  const baseDate = new Date("2024-01-01").getTime();

  return Array.from({ length: size }, (_, index) => {
    const id = index + 1;
    const region = REGIONS[index % REGIONS.length];
    const status = STATUSES[(index * 7) % STATUSES.length];
    const orders = (index * 13) % 120;
    const revenue = Math.round(((index * 37.87) % 9750) * 100) / 100;
    const satisfaction = ((index * 19) % 100) / 100;
    const daysOffset = (index * 11) % 365;
    const lastContact = new Date(baseDate + daysOffset * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    const owner = OWNERS[index % OWNERS.length];
    const followUpDay = (index * 5) % 28;
    const followUp = `2024-07-${(followUpDay + 1).toString().padStart(2, "0")}`;
    const priority = PRIORITIES[(index * 9) % PRIORITIES.length];

    return {
      id,
      customer: `Customer ${id.toString().padStart(6, "0")}`,
      region,
      status,
      orders,
      revenue,
      satisfaction,
      lastContact,
      contactOwner: owner,
      followUp,
      priority
    };
  });
};

const columnDefsTemplate: ColDef<SalesRecord>[] = [
  {
    field: "id",
    headerName: "ID",
    width: 120,
    pinned: "left"
  },
  {
    field: "customer",
    headerName: "Customer",
    width: 220
  },
  {
    field: "region",
    headerName: "Region",
    width: 160
  },
  {
    field: "status",
    headerName: "Status",
    width: 180
  },
  {
    field: "orders",
    headerName: "Orders",
    width: 160
  },
  {
    field: "revenue",
    headerName: "Revenue",
    width: 220,
    valueFormatter: ({ value }) => {
      if (typeof value !== "number") {
        return value;
      }

      return `$${value.toLocaleString(undefined, {
        minimumFractionDigits: 2
      })}`;
    }
  },
  {
    field: "satisfaction",
    headerName: "Satisfaction",
    width: 200,
    valueFormatter: ({ value }) =>
      typeof value === "number" ? `${(value * 100).toFixed(0)}%` : value
  },
  {
    field: "lastContact",
    headerName: "Last Contact",
    width: 200
  },
  {
    field: "contactOwner",
    headerName: "Owner",
    width: 200
  },
  {
    field: "followUp",
    headerName: "Follow Up",
    width: 220
  },
  {
    field: "priority",
    headerName: "Priority",
    width: 180
  }
];

const sizeOptions = [
  { label: "2,000 rows", value: 2000 },
  { label: "20,000 rows", value: 20000 },
  { label: "200,000 rows", value: 200000 }
];

const App = () => {
  const [rowCount, setRowCount] = useState<number>(200000);
  const [rowData, setRowData] = useState<SalesRecord[]>(() => buildDataset(200000));
  const [showScrollHint, setShowScrollHint] = useState<boolean>(true);

  const columnDefs = useMemo(
    () => columnDefsTemplate.map((column) => ({ ...column })),
    []
  );

const defaultColDef = useMemo<ColDef<SalesRecord>>(
  () => ({
      sortable: false,
      filter: false,
      resizable: true,
      suppressMenu: true,
      minWidth: 140
    }),
    []
  );

  useEffect(() => {
    setRowData(buildDataset(rowCount));
    setShowScrollHint(true);
  }, [rowCount]);

  const handleCountChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setRowCount(Number(event.target.value));
  };

  const handleBodyScroll = useCallback(
    (event: BodyScrollEvent) => {
      if (showScrollHint && (event.top !== 0 || event.left !== 0)) {
        setShowScrollHint(false);
      }
    },
    [showScrollHint]
  );

  return (
    <div className="layout">
      <header className="layout__header">
        <div>
          <h1>AG Grid Large Dataset Demo</h1>
          <p>
            Switch between dataset sizes to stress test virtualization. The grid renders 200,000 rows
            with custom columns to force horizontal scrolling.
          </p>
        </div>
        <label className="dataset-selector">
          <span>Dataset size</span>
          <select value={rowCount} onChange={handleCountChange}>
            {sizeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </header>
      <div className="layout__content">
        <div className="layout__grid">
          <AgGridReact<SalesRecord>
            className="ag-theme-quartz"
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            animateRows={true}
            rowSelection="multiple"
            suppressCellFocus={true}
            cacheQuickFilter={true}
            enableCellTextSelection={true}
            domLayout="normal"
            onBodyScroll={handleBodyScroll}
          />
          {showScrollHint ? (
            <div className="scroll-hint" aria-live="polite">
              <span className="scroll-hint__icon" aria-hidden="true">
                ⇕
              </span>
              <span className="scroll-hint__icon" aria-hidden="true">
                ⇔
              </span>
              <span>Use the scrollbars to navigate the dataset</span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default App;
