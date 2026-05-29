# SAP Questions Added to Q&A Chat Agent

This document lists all SAP-related questions and answers that have been integrated into the chat application.

## Questions from Excel File (5 Questions)

### 1. Credit Block Removal
**Questions:**
- "How to remove credit block from sales order"
- "Remove credit block"
- "Credit block"

**Answer:** Use tcode VKM4 in SAP to remove Credit Block from sales orders

---

### 2. Schedule Line Confirmation
**Questions:**
- "Why is schedule line not getting confirmed in sales order"
- "Schedule line not confirmed"
- "Schedule line"

**Answer:** Check status of the Sales Order at header level to see if there is a block. Check if the material used has correct grid. If the grid is old, system will not confirm the schedule lines

---

### 3. Delivery to AXIS
**Questions:**
- "Why delivery not dropped to axis"
- "Delivery not dropped"
- "Axis delivery"

**Answer:** Check if promocode is maintained in ZSD_DEALNO table

---

### 4. Delivery Creation Issues
**Questions:**
- "Why delivery is not getting created"
- "Delivery not created"
- "Delivery block"

**Answer:** Check if there is delivery block

---

### 5. Complete Allocation Cut
**Questions:**
- "Items are getting rejected in the orders with complete allocation cut"
- "Complete allocation cut"
- "Items rejected"

**Answer:** Check if there is sufficient quantities available in allocation in tcode ZALLALV

---

## Additional SAP Questions (5 New Questions)

### 6. Create Sales Order
**Questions:**
- "How to create sales order in sap"
- "Create sales order"
- "VA01"

**Answer:** Use transaction code VA01 in SAP to create a new sales order. Enter the order type, sales organization, distribution channel, and division, then add customer and material details.

---

### 7. Check Stock Availability
**Questions:**
- "How to check stock availability"
- "Stock availability"
- "MD04"

**Answer:** Use transaction code MD04 or MMBE to check stock availability in SAP. MD04 shows stock/requirements list for a material, while MMBE displays stock overview by plant and storage location.

---

### 8. Change Sales Order
**Questions:**
- "How to change sales order"
- "Change sales order"
- "VA02"

**Answer:** Use transaction code VA02 to change an existing sales order in SAP. Enter the sales order number and make necessary modifications to header or item level data.

---

### 9. Display Sales Order
**Questions:**
- "How to display sales order"
- "Display sales order"
- "VA03"

**Answer:** Use transaction code VA03 to display a sales order in SAP. Enter the sales order number to view all details in display mode without making changes.

---

### 10. Create Delivery
**Questions:**
- "How to create delivery in sap"
- "Create delivery"
- "VL01N"

**Answer:** Use transaction code VL01N to create an outbound delivery in SAP. Enter the shipping point and selection date, then select the sales orders to create deliveries. You can also use VL10B for collective processing of multiple orders.

---

## Summary

**Total Questions Added:** 10 SAP-related questions
- 5 from existing Excel file
- 5 additional new questions

**Key SAP Transaction Codes Covered:**
- VKM4 - Remove credit block
- ZALLALV - Check allocation
- VA01 - Create sales order
- VA02 - Change sales order
- VA03 - Display sales order
- MD04 - Stock/requirements list
- MMBE - Stock overview
- VL01N - Create delivery
- VL10B - Collective delivery processing

**Files Updated:**
1. `index-standalone.html` - Standalone version with embedded knowledge base
2. `server.js` - Backend server version with knowledge base

## How to Test

Open the chat application and try asking questions like:
- "How to remove credit block"
- "VA01"
- "Create sales order"
- "Check stock availability"
- "Why delivery not created"

The bot will respond with the appropriate SAP-related answers!