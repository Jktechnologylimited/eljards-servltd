// types/zoho.d.ts
interface ZohoSalesIQ {
  ready?: () => void;
  floatwindow?: {
    visible: (action: "show" | "hide") => void;
  };
  chat?: {
    start: () => void;
  };
  [key: string]: any;
}

interface Window {
  $zoho: {
    salesiq?: ZohoSalesIQ;
    [key: string]: any;
  };
}

// Declare $zoho globally
declare var $zoho: Window["$zoho"];