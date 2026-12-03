export const stripeSample = `automatic_payout_id,automatic_payout_effective_at,balance_transaction_id,currency,reporting_category,gross,fee,net,payout_reference_token
po_sample1,2026-11-12,txn_charge1,usd,charge,120,3.60,116.40,STRIPE1001
po_sample1,2026-11-12,txn_refund1,usd,refund,-20,0,-20,STRIPE1001
po_sample2,2026-11-14,txn_charge2,usd,charge,80,2.40,77.60,STRIPE1002
po_sample3,2026-11-17,txn_charge3,usd,charge,50,1.50,48.50,STRIPE1003
`

export const bankSample = `Date,Amount,Currency,Description
2026-11-12,96.40,USD,STRIPE1001
2026-11-14,75.60,USD,STRIPE1002
2026-11-18,48.50,USD,Stripe deposit
2026-11-19,23.50,USD,Other deposit
`
