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
## Week 7 – Roles, Security Rules and Cloud Storage

### Question 1: Explain one Firestore security rule line by line.

```javascript
match /menu/{itemId} {
  allow read: if true;
  allow write: if isAdmin()
    || ownsVendor(vendorId);
}
```

The match statement identifies the menu documents belonging to a particular vendor. The `allow read: if true` statement allows users to view the food menu. The `allow write` statement restricts modifications to administrators and authorized vendor owners. The `isAdmin()` function checks whether the authenticated user has the admin role. The `ownsVendor(vendorId)` function checks whether the authenticated user is the approved owner of the vendor. Students and unauthorized vendors cannot modify the menu because they do not satisfy these conditions.

### Question 2: Who can read and write each Firestore collection?

| Collection | Read permission | Write permission |
|---|---|---|
| users | Account owner and admin | Users can create their own student profile and update permitted fields. Admins can update profiles and roles. |
| vendors | Everyone for approved vendors, the owner for their own vendor, and admins | Students can submit their own vendor applications. Admins manage approvals, while approved vendors can update permitted shop fields. |
| menu | Everyone | Admins and authorized vendor owners |
| orders | Order owner, assigned vendor owner and admin | Users can create their own orders. Vendors can update order status, while students can change pickup time or cancel their own Received orders. |
| recent | Account owner only | Account owner only, with a maximum of five recently viewed items |

The Firestore security rules control access according to authentication, ownership and user roles. Each collection has different permissions depending on its purpose. Students cannot promote themselves to administrators or modify vendor menus. Vendors are restricted to managing their authorized shops and orders. The Recently Viewed collection is protected so that users cannot access another user's viewing history.

### Question 3: Why is hiding vendor buttons in React not enough?

Hiding vendor buttons in React only prevents students from accessing certain functions through the normal user interface. It does not prevent someone from attempting to send requests directly to Firestore. A user could use the browser developer tools to attempt to modify a menu item without clicking any button. Firestore Security Rules provide the actual protection by checking every database request. The rules verify the user's identity, role and ownership before allowing an operation. Unauthorized requests are rejected with a permission-denied error.

### Personal Feature – Recently Viewed

My matric number ends with the digit 9, so my personal feature is Recently Viewed. The feature stores up to five recently viewed food items in the Firestore document `recent/{uid}`. During Week 7, security rules were introduced to ensure that only the account owner can read, create, update or delete their recently viewed data. This protects the user's viewing history from unauthorized access. The security rule also prevents the document from storing more than five items.

### Problems Encountered and Solutions

During development, I encountered a blank screen caused by accessing the role variable before it was initialized in AuthProvider.jsx. I corrected the variable initialization order to resolve the problem.

I also encountered a Firestore permission-denied error because the users collection rule was incorrectly nested inside the vendors collection rule. I corrected the rule structure by moving the users collection rule to the appropriate level.

The optional menu photo feature was skipped because it was not required for the Week 7 assessment.

## Week 8 – Reflection

### Question 1: List your tests, what they check, and what bugs they would catch.

I created automated tests using Vitest and React Testing Library to check important functionality in CampusEats. The checkout validation tests help identify invalid or missing customer information before an order is submitted. The menu component tests check whether food information and user interactions work correctly. The protected route tests help identify problems with access control in the React interface. For my personal feature, I created tests to ensure that Recently Viewed items do not contain duplicates, display the newest item first, and retain a maximum of five items. These tests help detect unexpected behaviour when changes are made to the application.

### Question 2: Explain your deployment process, live URL, and a deployment problem you encountered.

I used Firebase Hosting to make CampusEats accessible online. I prepared the production version of the application using the npm run build command. I used Firebase deployment commands to upload the application to Firebase Hosting. My live application URL is [INSERT YOUR LIVE FIREBASE URL]. One problem I encountered during deployment was [DESCRIBE YOUR ACTUAL DEPLOYMENT PROBLEM]. I resolved this problem by [DESCRIBE YOUR ACTUAL SOLUTION].

### Question 3: What is one decision from Weeks 5–8 that you would make differently?

If I were to develop CampusEats again, I would introduce automated testing earlier in the development process. During development, I encountered several errors involving imports, Firebase permissions and component logic. Introducing tests earlier could help identify some of these problems before additional features are implemented. I would also separate reusable calculations from React components and Firebase services from the beginning. This would make the application easier to maintain, debug and improve. Overall, I learned that organizing and testing code throughout development is important for building a reliable application.