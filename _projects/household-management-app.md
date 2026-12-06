---
layout: project
title: Household Management App
order: 2
summary: "A web app to budget, track expenses, and manage a household's pantry inventory."
images:
  - /assets/img/projects/Overview.png
  - /assets/img/projects/Wizard-1.png
  - /assets/img/projects/Wizard-2.png
  - /assets/img/projects/Wizard-3.png
  - /assets/img/projects/Budget-Tab.png
  - /assets/img/projects/Utility-Pool.png
  - /assets/img/projects/Expense-Log.png
  - /assets/img/projects/Pantry.png
  - /assets/img/projects/Restock.png
  - /assets/img/projects/Recipes.png
  - /assets/img/projects/Previous-Cycle.png
link: "https://inventory-and-budget.web.app/"
link_label: "Open the app →"
tags: [Web app, Budgeting, Inventory, Built with Gemini & Claude]
---
## What Is It?
A web app for running a household: it calculates the budget, tracks expenses, and keeps pantry inventory levels up to date.

## Why and How was it Made?
When moving into my new apartment with my wife after having just gotten married, I needed a way to help us budget our life and future. I wasn't so familiar with how budgeting worked beyond "don't spend beyond your means," so I learned and built Excel sheets to help me categorize bills and splitting up income. Having all these Excel sheets for different periods, and trying to automate it with macros made it too unorganized, and I needed a way to simplify and combine it all into one place. I used Claude to build a local version 1 as a simple at home budget and expense tracker by uploading the Excel files I had, and specifying the different actions I wanted to take.

Being someone who loved the idea of knowing how much I had in the house, I looked into different pantry apps--where I can add items from my pantry to track how much I have, and the app would recommend recipes based on supply. The apps available just didn't seem to work for me. The solution I came up with was to make an Excel sheet of every item I had and every category of item. With the help of a couple macros, a shopping list could be generated based on supply and then automatically added back to the pantry at the end of a shopping trip. To  consolidate my grocery budget and expenses with my shopping list and inventory, I took the Excel sheet, uploaded it to Claude, and added a function to my app to see my pantry and create shopping lists.

I soon felt this was an app my friends (who were all in college) could benefit from. I taught myself how to upload to and use Google's Firebase to make the Household Management App public, allowing for individual users with Google Sign-In features and Google Calendar API connection to see events in the app itself.
I am currently still rolling out updates to help make the Household Management App more personal to the user--including a set-up wizard to create spending categories, pantry categories, and editing budget calculations. 

## Key features
- **Multiple Functions:** Overview, Kitchen, & Finance tabs allow the user to manage inventory, summarize spending, and manage budget calculations.
- **Sinking Reserve Pool:** Set money aside over time for larger or irregular costs, so they're covered when they come up.
- **Automatic Shopping List:** The app builds the shopping list from what's running low. At the end of a trip, enter the amounts and prices to restock the pantry, and the trip is logged as an expense with its total.
- **Set-Up Wizard:** Customize and personalize the app to work how you need.
- **Sharing Households:** Invite family members to the household so they can see expenses and update the pantry too
