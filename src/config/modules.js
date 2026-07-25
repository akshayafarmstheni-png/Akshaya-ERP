/**
 * ==========================================================
 * Akshaya AI CRM
 * Zoho CRM Module Registry
 * ==========================================================
 * Add a new Zoho module here only.
 * No need to create routes/controllers manually.
 * ==========================================================
 */

module.exports = [

    // =========================
    // CRM
    // =========================

    {
        name: "Leads",
        route: "leads",
        fields: "First_Name,Last_Name,Company,Email,Phone,Lead_Status"
    },

    {
        name: "Contacts",
        route: "contacts",
        fields: "First_Name,Last_Name,Email,Phone,Mobile,Account_Name"
    },

    {
        name: "Accounts",
        route: "accounts",
        fields: "Account_Name,Phone,Website,Industry,Annual_Revenue"
    },

    {
        name: "Deals",
        route: "deals",
        fields: "Deal_Name,Stage,Amount,Closing_Date,Account_Name"
    },

    {
        name: "Tasks",
        route: "tasks",
        fields: "Subject,Status,Due_Date,Priority"
    },

    {
        name: "Events",
        route: "events",
        fields: "Event_Title,Start_DateTime,End_DateTime"
    },

    {
        name: "Calls",
        route: "calls",
        fields: "Subject,Call_Type,Call_Start_Time"
    },

    {
        name: "Meetings",
        route: "meetings",
        fields: "Event_Title,Start_DateTime,End_DateTime"
    },

    {
        name: "Notes",
        route: "notes",
        fields: "Note_Title,Note_Content"
    },

    {
        name: "Attachments",
        route: "attachments",
        fields: ""
    },

    // =========================
    // SALES
    // =========================

    {
        name: "Products",
        route: "products",
        fields: "Product_Name,Product_Code,Unit_Price,Qty_in_Stock"
    },

    {
        name: "Price_Books",
        route: "pricebooks",
        fields: "Price_Book_Name"
    },

    {
        name: "Quotes",
        route: "quotes",
        fields: "Subject,Quote_Number,Stage"
    },

    {
        name: "Sales_Orders",
        route: "salesorders",
        fields: "Subject,Sales_Order_Number,Status"
    },

    {
        name: "Purchase_Orders",
        route: "purchaseorders",
        fields: "Subject,PO_Number,Status"
    },

    {
        name: "Invoices",
        route: "invoices",
        fields: "Subject,Invoice_Number,Status"
    },

    {
        name: "Vendors",
        route: "vendors",
        fields: "Vendor_Name,Phone,Email"
    },

    // =========================
    // MARKETING
    // =========================

    {
        name: "Campaigns",
        route: "campaigns",
        fields: "Campaign_Name,Status,Type"
    },

    // =========================
    // SUPPORT
    // =========================

    {
        name: "Cases",
        route: "cases",
        fields: "Case_Number,Subject,Status"
    },

    {
        name: "Solutions",
        route: "solutions",
        fields: "Solution_Title,Status"
    },

    // =========================
    // INVENTORY
    // =========================

    {
        name: "Inventory",
        route: "inventory",
        fields: ""
    },

    // =========================
    // CUSTOM
    // =========================

    {
        name: "CustomModule1",
        route: "custommodule1",
        fields: ""
    },

    {
        name: "CustomModule2",
        route: "custommodule2",
        fields: ""
    }

];