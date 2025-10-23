# CAC and ROI Calculator - Design Document

## Overview

This calculator is designed for sales leadership to accurately measure **Customer Acquisition Cost (CAC)** and **Return on Investment (ROI)** by tracking individual sales team members, their compensation structures, and associated sales and marketing expenses.

---

## Key Metrics Calculated

### 1. Customer Acquisition Cost (CAC)
**Formula:** `CAC = Total Sales & Marketing Costs / Number of New Customers Acquired`

Where Total Sales & Marketing Costs includes:
- Sales team compensation (base salary + commissions)
- Marketing expenses
- Sales tools and software costs
- Overhead and other operational costs

### 2. Return on Investment (ROI)
**Formula:** `ROI = (Revenue Generated - Total Costs) / Total Costs × 100%`

### 3. Additional Metrics
- **CAC Payback Period:** Time to recover acquisition cost
- **Customer Lifetime Value to CAC Ratio (LTV:CAC):** Efficiency metric
- **Cost per Lead (CPL)**
- **Conversion Rate**
- **Average Deal Size**
- **Sales Efficiency Ratio**

---

## Required Input Categories

### A. Sales Team Member Inputs (Individual Level)

Each sales team member should have the following attributes:

1. **Basic Information**
   - Name
   - Role/Title (SDR, AE, Sales Manager, etc.)
   - Employment Type (Full-time, Part-time, Contract)

2. **Compensation Structure**
   - Base Salary (annual or monthly)
   - Commission Rate (% or fixed amount per deal)
   - Commission Structure Type (% of deal value, tiered, flat fee)
   - Bonuses (quarterly/annual targets)
   - Benefits & Payroll Taxes (typically 20-30% of base)
   - One-Time Recruiter Fee (hiring cost to be amortized)

3. **Performance Metrics**
   - Number of Deals Closed (in period)
   - Total Revenue Generated (in period)
   - Number of Leads Generated/Worked
   - Conversion Rate (%)

### B. Marketing & Operational Costs

1. **Marketing Expenses**
   - Advertising Spend (Google Ads, LinkedIn, Facebook, etc.)
   - Content Marketing Costs
   - Events & Trade Shows
   - Marketing Software/Tools (HubSpot, Marketo, etc.)
   - Agency/Consultant Fees

2. **Sales Tools & Technology**
   - CRM Subscription (Salesforce, HubSpot, etc.)
   - Sales Engagement Tools (Outreach, SalesLoft, etc.)
   - Data & Lead Generation Tools (ZoomInfo, Apollo, etc.)
   - Communication Tools (Zoom, Slack, etc.)

3. **Overhead Costs**
   - Office Space Allocation
   - Equipment & Hardware
   - Training & Development
   - Travel & Entertainment

### C. Business Performance Inputs

1. **Customer Metrics**
   - Total Number of New Customers Acquired (in period)
   - Average Customer Lifetime Value (LTV)
   - Average Contract Value (ACV)
   - Customer Retention Rate

2. **Time Period**
   - Calculation Period (Monthly, Quarterly, Annual)
   - Start Date
   - End Date

### D. Pipeline & Lead Metrics

1. **Lead Generation**
   - Total Leads Generated
   - Marketing Qualified Leads (MQLs)
   - Sales Qualified Leads (SQLs)

2. **Conversion Metrics**
   - Lead to Opportunity Conversion Rate
   - Opportunity to Customer Conversion Rate
   - Average Sales Cycle Length (days)

---

## Calculator Features

### 1. Team Member Management
- Add/Remove individual sales team members
- Edit compensation and performance data
- View individual contribution to CAC
- Compare team member efficiency

### 2. Cost Aggregation
- Automatic calculation of total sales costs
- Breakdown by category (salaries, commissions, marketing, tools, overhead)
- Period-over-period comparison

### 3. Dynamic Calculations
- Real-time CAC calculation as inputs change
- ROI calculation with revenue attribution
- LTV:CAC ratio
- CAC payback period (months)
- Cost per lead and cost per opportunity

### 4. Visualization & Reporting
- CAC trend over time
- Cost breakdown pie/bar charts
- Individual vs. team performance
- ROI by sales team member
- Export capability (CSV/PDF)

### 5. Scenario Planning
- "What-if" analysis for hiring decisions
- Impact of commission structure changes
- Marketing spend optimization

---

## User Interface Structure

### Main Dashboard
- Summary cards showing:
  - Total CAC
  - Overall ROI
  - LTV:CAC Ratio
  - Total Customers Acquired
  - Total Revenue Generated

### Team Members Section
- Table/list of all sales team members
- Quick add/edit functionality
- Individual performance metrics

### Costs Section
- Marketing expenses input
- Tools & technology costs
- Overhead allocation

### Business Metrics Section
- Customer data inputs
- Lead and pipeline metrics
- Time period selector

### Results & Analytics
- Detailed calculations breakdown
- Visual charts and graphs
- Export and sharing options

---

## Technical Implementation Notes

### Data Structure
- Store team members as objects with nested compensation and performance data
- Maintain separate cost categories for easy breakdown
- Calculate derived metrics dynamically from base inputs

### Validation
- Ensure positive numbers for costs and revenue
- Validate percentage fields (0-100% or 0-1)
- Require minimum inputs for meaningful calculations

### Formulas Summary

```
Total Sales Compensation = Σ(Base Salary + Commissions + Benefits) for all team members
Total Costs = Total Sales Compensation + Marketing Costs + Tools Costs + Overhead
CAC = Total Costs / Number of New Customers
ROI = ((Total Revenue - Total Costs) / Total Costs) × 100%
LTV:CAC = Average Customer Lifetime Value / CAC
Payback Period = CAC / (Average Monthly Revenue per Customer)
```

---

## Success Criteria

The calculator should enable sales leadership to:
1. ✓ Accurately track all acquisition costs at individual and team levels
2. ✓ Make data-driven decisions about hiring and compensation
3. ✓ Identify most efficient sales team members
4. ✓ Optimize marketing and sales tool spending
5. ✓ Forecast CAC impact of strategic changes
6. ✓ Demonstrate ROI to executive leadership


