// const cds = require('@sap/cds');

// module.exports = cds.service.impl(function() {

//     this.before('READ', 'PurchaseOrders', (req) => {
//         if (!req.query.SELECT.where) {
//             req.query.SELECT.where = [
//                 { ref: ['status'] }, '=', { val: 'open' }
//             ];
//         }
//     });

// });