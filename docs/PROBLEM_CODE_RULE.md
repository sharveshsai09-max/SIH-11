# S.P.O.T. Problem Code Rule

Every submitted problem receives a backend-generated code in the form:

`nameofproblem_001`

The problem title is normalized by removing spaces and punctuation, then a sequential three-digit suffix is allocated for that title prefix.

Examples:
- `networkissue_001`
- `watersupply_001`
- `watersupply_002`

The browser never chooses the final sequence number. The backend assigns it after checking stored records.
