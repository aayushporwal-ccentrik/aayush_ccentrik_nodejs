using { my.po as my } from '../db/schema';

service POService {
    entity PurchaseOrders as projection on my.PurchaseOrders;
}