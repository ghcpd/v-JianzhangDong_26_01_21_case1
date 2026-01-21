# 🧪 Testing Guide - Home Inventory Tracker

## Quick Test Checklist

Use this guide to verify all features are working correctly.

---

## ✅ Feature Testing

### 1️⃣ Dashboard Overview (Feature 5)

**Test Steps:**
1. ✅ Look at the top section labeled "📊 Dashboard"
2. ✅ Verify you see 4 statistics cards:
   - Total Items: Should show 5
   - Total Value: Should show $5,747.98
   - Under Warranty: Should show active warranties
   - Expiring Soon: May show warranties expiring within 30 days

3. ✅ Check for alerts below the statistics
4. ✅ Click the "−" button to collapse the dashboard
5. ✅ Click the "+" button to expand it again

**Expected Result:** Dashboard displays all statistics and can be toggled.

---

### 2️⃣ Add New Item (Feature 1)

**Test Steps:**
1. ✅ Click the "+ Add New Item" button at the top
2. ✅ Fill in the form:
   - **Name**: Test Microwave
   - **Category**: Appliance
   - **Location**: Kitchen
   - **Purchase Date**: (Select today's date)
   - **Price**: 299.99
   - **Warranty (months)**: 12
   - **Condition**: Excellent
   - **Maintenance Notes**: Clean interior weekly

3. ✅ Click "Add Item" button
4. ✅ Verify the form closes
5. ✅ Scroll down and find your new item in the list
6. ✅ Verify it shows at the top (newest first)

**Expected Result:** New item appears in the list immediately with all details correct.

---

### 3️⃣ Search & Filter (Feature 4)

**Test the Search:**
1. ✅ In the "Search" box, type "Samsung"
2. ✅ Verify only the Samsung Refrigerator appears
3. ✅ Clear the search box
4. ✅ Type "clean" and see items with "clean" in maintenance notes

**Test Category Filter:**
1. ✅ Select "Electronics" from the Category dropdown
2. ✅ Verify only electronic items appear (LG TV)
3. ✅ Select "Appliance"
4. ✅ Verify appliances appear (Refrigerator, Vacuum, Microwave if added)
5. ✅ Select "All Categories" to reset

**Test Location Filter:**
1. ✅ Select "Living Room" from Location dropdown
2. ✅ Verify only living room items appear
3. ✅ Select "Kitchen"
4. ✅ Select "All Locations" to reset

**Test Sort Options:**
1. ✅ Select "Name" - Items should be alphabetical
2. ✅ Select "Category" - Items grouped by category
3. ✅ Select "Location" - Items grouped by room
4. ✅ Select "Warranty Expiration" - Items by warranty date

**Combine Filters:**
1. ✅ Search for "e" + Category "Appliance"
2. ✅ Verify only appliances with "e" in name/notes appear

**Expected Result:** All filters work individually and in combination.

---

### 4️⃣ Edit Item (Feature 2)

**Test Steps:**
1. ✅ Find any item card (e.g., "Leather Sofa")
2. ✅ Click the "✏️ Edit" button
3. ✅ Modal should open with all current values filled in
4. ✅ Make changes:
   - Change Condition to "Fair"
   - Update Maintenance Notes: "Conditioned on Jan 21, 2026"
   - Set Next Maintenance Date: (30 days from today)

5. ✅ Click "Save Changes"
6. ✅ Verify modal closes
7. ✅ Check the item card shows updated information

**Test Cancel:**
1. ✅ Click "✏️ Edit" on another item
2. ✅ Change some values
3. ✅ Click "Cancel" button
4. ✅ Verify changes were NOT saved

**Test Close (X):**
1. ✅ Click "✏️ Edit" on an item
2. ✅ Click the "✕" in the top right
3. ✅ Verify modal closes without saving

**Expected Result:** Edits save correctly, cancel/close work without saving.

---

### 5️⃣ Delete Item (Feature 3)

**Test Steps:**
1. ✅ Find an item card
2. ✅ Click the "🗑️ Delete" button
3. ✅ Confirmation dialog should appear with message: "Are you sure you want to delete [Item Name]?"
4. ✅ Click "Cancel" first time
5. ✅ Verify item is NOT deleted
6. ✅ Click "🗑️ Delete" again
7. ✅ Click "OK" in the confirmation
8. ✅ Verify item disappears from the list
9. ✅ Check the "Showing X of Y items" count decreased

**Expected Result:** Deletion requires confirmation, item removed after confirming.

---

### 6️⃣ Data Persistence

**Test Steps:**
1. ✅ Add a unique item (e.g., "Test Item 123")
2. ✅ Note the current number of items
3. ✅ Close the browser tab
4. ✅ Reopen http://localhost:3000
5. ✅ Verify "Test Item 123" is still there
6. ✅ Verify all your changes are preserved

**Expected Result:** All data persists after page refresh or browser restart.

---

### 7️⃣ Warranty & Maintenance Alerts

**Test Expiring Warranty Alert:**
1. ✅ Add a new item with warranty expiring soon:
   - Name: "Soon to Expire Item"
   - Purchase Date: (30 days ago)
   - Warranty: 1 month

2. ✅ Check Dashboard for "Warranties Expiring Within 30 Days" alert
3. ✅ Verify your item appears in the alert

**Test Upcoming Maintenance Alert:**
1. ✅ Edit an item
2. ✅ Set Next Maintenance Date to 7 days from today
3. ✅ Check Dashboard for "Upcoming Maintenance Within 14 Days" alert
4. ✅ Verify item appears in the alert

**Test Overdue Maintenance Alert:**
1. ✅ Edit an item
2. ✅ Set Next Maintenance Date to yesterday
3. ✅ Check Dashboard for "Overdue Maintenance" alert (red)
4. ✅ Verify item appears with priority

**Expected Result:** Alerts appear when conditions are met, color-coded correctly.

---

### 8️⃣ Visual Elements

**Test Item Card Display:**
1. ✅ Verify each card shows:
   - Category emoji (🔌 🛋️ 📱 🔧 📦)
   - Item name
   - "Warranty Active" or "Warranty Expired" badge
   - Condition badge (colored by status)
   - All item details
   - Edit and Delete buttons

**Test Badge Colors:**
- ✅ Green badges for "Excellent", "Warranty Active"
- ✅ Blue badges for "Good"
- ✅ Orange badges for "Fair", "Expiring Soon"
- ✅ Red badges for "Needs Repair", "Warranty Expired"

**Test Hover Effects:**
1. ✅ Hover over item cards - should lift slightly
2. ✅ Hover over buttons - should change color
3. ✅ Hover over stats cards - should lift

**Expected Result:** Visual feedback on all interactive elements.

---

### 9️⃣ Responsive Design

**Test Desktop View (if possible):**
1. ✅ Full width (1200px+): 3 columns of items
2. ✅ Filter bar: horizontal layout
3. ✅ Stats: 4 columns

**Test Tablet View:**
1. ✅ Medium width (768-1024px): 2 columns
2. ✅ Filter bar: 2 columns

**Test Mobile View:**
1. ✅ Small width (<768px): 1 column
2. ✅ Filter bar: stacked vertically
3. ✅ All content readable and accessible

**Expected Result:** Layout adapts smoothly to all screen sizes.

---

### 🔟 Edge Cases

**Test Empty States:**
1. ✅ Delete all items
2. ✅ Verify "No items yet" message appears
3. ✅ Dashboard shows simplified view

**Test No Search Results:**
1. ✅ Search for "xyz123"
2. ✅ Verify "No items match your current filters" appears
3. ✅ Click "Clear Filters" button
4. ✅ All items reappear

**Test Form Validation:**
1. ✅ Try to add item without name - should show alert
2. ✅ Try to add item with price = 0 - should show alert
3. ✅ Try negative warranty period - should prevent

**Expected Result:** App handles edge cases gracefully.

---

## 🎯 Complete Test Results

If all checkmarks above are ✅, the application is fully functional!

### Summary Checklist:
- ✅ Dashboard displays correctly
- ✅ Can add new items
- ✅ Can edit items
- ✅ Can delete items (with confirmation)
- ✅ Search works
- ✅ Filters work
- ✅ Sorting works
- ✅ Data persists
- ✅ Alerts appear correctly
- ✅ Visual design is clean
- ✅ Responsive layout works
- ✅ Edge cases handled

---

## 🐛 If Something Doesn't Work

1. **Check the browser console** (F12) for errors
2. **Refresh the page** (Ctrl+R or Cmd+R)
3. **Clear localStorage** and restart:
   ```javascript
   localStorage.clear()
   location.reload()
   ```
4. **Restart the dev server**:
   - Press Ctrl+C in terminal
   - Run `start.bat` again

---

## 📊 Sample Data Items

The app comes with 5 pre-loaded items:

1. **Samsung Refrigerator** (Appliance, Kitchen)
2. **LG 55" OLED TV** (Electronics, Living Room)
3. **Leather Sofa** (Furniture, Living Room)
4. **DeWalt Drill Set** (Tools, Garage)
5. **Dyson Vacuum Cleaner** (Appliance, Other)

Use these to test filtering, sorting, and other features!

---

**Happy Testing! 🎉**
