namespace my.po;

//Creating a entity describing the fields in table
entity PurchaseOrders {
    key ID          : UUID;
        poNumber    : String(20);
        vendor      : String(100);
        amount      : Decimal(15,2);
        status      : String(20);
}