export const example = `<?xml version="1.0" encoding="UTF-8"?>
<Document xmlns="urn:iso:std:iso:20022:tech:xsd:camt.053.001.08">
<BkToCstmrStmt>
<GrpHdr><MsgId>Example</MsgId><CreDtTm>2026-04-04T07:00:00Z</CreDtTm></GrpHdr>
<Stmt>
<Id>S-001</Id>
<Acct><Id><Othr><Id>DEMO-01</Id></Othr></Id></Acct>
<Ntry>
<Amt Ccy="EUR">1250.00</Amt><CdtDbtInd>CRDT</CdtDbtInd><Sts><Cd>BOOK</Cd></Sts>
<BookgDt><Dt>2026-04-02</Dt></BookgDt><ValDt><Dt>2026-04-02</Dt></ValDt>
<AcctSvcrRef>REF-101</AcctSvcrRef><BkTxCd><Prtry><Cd>TRANSFER</Cd></Prtry></BkTxCd>
<NtryDtls><TxDtls><RltdPties><Dbtr><Pty><Nm>Maple Studio</Nm></Pty></Dbtr></RltdPties><RmtInf><Ustrd>Invoice 104</Ustrd></RmtInf></TxDtls></NtryDtls>
</Ntry>
<Ntry>
<Amt Ccy="EUR">48.75</Amt><CdtDbtInd>DBIT</CdtDbtInd><Sts><Cd>BOOK</Cd></Sts>
<BookgDt><Dt>2026-04-03</Dt></BookgDt><ValDt><Dt>2026-04-02</Dt></ValDt>
<AcctSvcrRef>REF-102</AcctSvcrRef><BkTxCd><Prtry><Cd>CARD</Cd></Prtry></BkTxCd>
<NtryDtls><TxDtls><RltdPties><Cdtr><Pty><Nm>Corner Market</Nm></Pty></Cdtr></RltdPties><RmtInf><Ustrd>Supplies</Ustrd></RmtInf></TxDtls></NtryDtls>
</Ntry>
</Stmt></BkToCstmrStmt></Document>`
