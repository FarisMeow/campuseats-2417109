## Week 6 – Cloud Firestore: CRUD and Real-Time Data

### Question 1: Explain what happens from the moment you click Place Order until the new order appears on your Orders page.

When the student clicks the Place Order button, the `handlePlaceOrder()` function in App.jsx is executed. This function validates the student and cart information before calling `placeOrders()` from orders.js. The `placeOrders()` function groups the selected food items according to their vendors and creates an order document for each vendor using a Firestore batch write. After the orders are successfully saved, the shopping cart is cleared and the student is redirected to the confirmation page. The `useOrders()` hook uses `subscribeToMyOrders()` to listen for changes in Firestore through `onSnapshot()`. When a new order is detected, the order history automatically updates. Therefore, I do not need to manually call `setOrders()` inside the order placement function because the Firestore listener handles the updates.

### Question 2: Why is orders a top-level collection, and why does each order copy vendorName and each item's name and price instead of storing only IDs?

The orders collection is stored as a top-level collection because students may place orders from different vendors. This structure makes it easier to retrieve all orders belonging to a particular student using their studentUid. Each order also stores the vendor name, food item name and price at the time the order is placed. This ensures that the original order information remains accurate even if a vendor changes its menu or prices later. It also reduces the need to retrieve additional vendor and menu documents whenever the order history is displayed. This makes the order history easier to maintain and retrieve.

### Question 3: Your personal feature – which Firestore path and fields hold its data, and which line of your code reads it?

My assigned personal feature is Recently Viewed Items because the last digit of my matric number is 9. The recently viewed data is stored in Firestore under the path `recent/{uid}`, where uid represents the authenticated student's unique user ID. Each document contains an items array and an updatedAt timestamp. Each item stores its ID, name, price, description, category, vendor ID, vendor name and viewedAt value. The application limits the array to five items, removes duplicates and displays the newest item first. The subscribeToRecent() function in recent.js reads the data using the following Firestore listener:

`return onSnapshot(ref, ...)`

This listener allows the recently viewed list to update automatically across different browsers using the same student account.

### Bug Encountered During Development

During Phase 4, I encountered an error in App.jsx after replacing the existing order placement function. The problem occurred because part of the old localStorage order placement code remained underneath the new Firestore function. This caused undefined variables and an extra closing bracket. I resolved the problem by removing the duplicate code and keeping only the new asynchronous handlePlaceOrder() function. From this experience, I learned to check the complete function structure when replacing existing code.