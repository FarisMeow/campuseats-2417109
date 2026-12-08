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