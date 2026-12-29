# BizFlow — Demo logins (one per role)

Create them (and sample data for each role) with:

```bash
cd backend
npm run seed
```

Then open http://localhost:5173/login and use any account below.
**Password for all: `Demo@1234`**

| Role | Email | Lands on |
|---|---|---|
| Super Admin | superadmin@demo.bizflow.local | /super-admin/dashboard |
| Business Owner | owner@demo.bizflow.local | /admin/dashboard |
| Manager | manager@demo.bizflow.local | /manager/dashboard |
| Employee | employee@demo.bizflow.local | /employee/dashboard |
| Sales Executive | sales_executive@demo.bizflow.local | /sales/dashboard |
| Customer | customer@demo.bizflow.local | /customer/dashboard |

Re-running `npm run seed` resets the demo business and re-creates these accounts.

## Real accounts instead
```bash
npm run create-admin -- "Your Name" you@company.com "StrongPass@123"
npm run remove-demo      # removes demo data (keeps demo Super Admin until a real one exists)
```
