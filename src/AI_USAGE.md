## Week 5 – Firebase Authentication

**AI Tool Used:** ChatGPT

**Purpose:**
- Understanding Firebase Authentication.
- Implementing AuthContext and AuthProvider.
- Creating login and registration pages.
- Implementing protected routes.
- Developing the Recently Viewed Items personal feature.
- Troubleshooting React and JavaScript errors.

**What I kept or changed:**

I adapted the suggested code to fit my existing CampusEats project structure. I implemented authentication and recently viewed items without creating an additional VendorPage component.

**One thing the AI got wrong:**

The AI initially assumed that the user variable was already declared in App.jsx. This caused a blank screen with the error "Uncaught ReferenceError: user is not defined".

I identified the error using the browser developer console and corrected it by importing useAuth and declaring the user variable before using it.

**Verification:**

[Record the functions you successfully tested, including authentication, protected routes and recently viewed items.]
## Week 6 – AI Usage Log

### AI Tool Used

ChatGPT

### Purpose of AI Usage

I used ChatGPT to assist me in understanding and implementing Cloud Firestore CRUD operations and real-time data synchronisation in the CampusEats application.

### What I Asked

- How to connect Firebase Firestore to my React application.
- How to retrieve vendors and menus using onSnapshot().
- How to create and store orders using Firestore batch writes.
- How to display live order history.
- How to change pickup times and cancel orders.
- How to migrate my Recently Viewed Items feature to Firestore.
- How to configure Firestore security rules.
- How to identify and resolve coding errors in App.jsx.

### What I Kept

I retained the Firestore service functions, custom React hooks, order management functions, recently viewed implementation and relevant security rules suggested by ChatGPT.

### What I Changed

I adapted the suggested implementation to my existing CampusEats folder structure. My project uses OrderHistory.jsx instead of OrdersPage.jsx, and cart management is handled directly in App.jsx instead of using a separate CartProvider.

### One Limitation or Mistake in the AI Suggestions

The AI initially retained a cart implementation that identified food items using only their item IDs. This could cause items from different vendors to be treated as the same item if their IDs are identical. The implementation therefore requires unique menu item IDs across vendors or a combination of vendor ID and item ID to identify cart items correctly.

### What I Learned

I learned how Firestore supports Create, Read, Update and Delete operations. I also learned how onSnapshot() provides real-time updates without manually refreshing the application. Separating Firestore operations into service files makes the application easier to maintain. I understand that AI-generated code must be reviewed, adapted and tested before it is used in an application.