export const example = `<samlp:Response xmlns:samlp="urn:oasis:names:tc:SAML:2.0:protocol"
  xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
  ID="_demo_response" Version="2.0" IssueInstant="2026-04-18T09:30:00Z"
  Destination="https://app.example.com/saml/acs" InResponseTo="_demo_request">
  <saml:Issuer>https://login.example.com/saml</saml:Issuer>
  <samlp:Status>
    <samlp:StatusCode Value="urn:oasis:names:tc:SAML:2.0:status:Success"/>
  </samlp:Status>
  <saml:Assertion ID="_demo_assertion" Version="2.0" IssueInstant="2026-04-18T09:30:00Z">
    <saml:Issuer>https://login.example.com/saml</saml:Issuer>
    <saml:Subject>
      <saml:NameID>alex@example.com</saml:NameID>
      <saml:SubjectConfirmation Method="urn:oasis:names:tc:SAML:2.0:cm:bearer">
        <saml:SubjectConfirmationData Recipient="https://app.example.com/saml/acs"
          InResponseTo="_demo_request" NotOnOrAfter="2026-04-18T09:35:00Z"/>
      </saml:SubjectConfirmation>
    </saml:Subject>
    <saml:Conditions NotBefore="2026-04-18T09:29:30Z" NotOnOrAfter="2026-04-18T09:35:00Z">
      <saml:AudienceRestriction>
        <saml:Audience>https://app.example.com/saml</saml:Audience>
      </saml:AudienceRestriction>
    </saml:Conditions>
  </saml:Assertion>
</samlp:Response>`
