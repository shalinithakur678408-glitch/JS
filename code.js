// Import the readline-sync module to take user input from the console
const readline = require('readline-sync');

// Define the Hotel Name as a constant
const hotelName = "Grand Galaxy Hotel";

// 3. Define the hotel food menu using an array of objects
const menu = [
    { id: 1, name: "Burger", price: 150 },
    { id: 2, name: "Pizza", price: 300 },
    { id: 3, name: "Pasta", price: 200 },
    { id: 4, name: "Sandwich", price: 100 },
    { id: 5, name: "Momos", price: 80 },
    { id: 6, name: "Chowmein", price: 120 },
    { id: 7, name: "Coffee", price: 60 },
    { id: 8, name: "Tea", price: 30 },
    { id: 9, name: "Cold Drink", price: 50 },
    { id: 10, name: "Ice Cream", price: 90 },
    // Monday
    { id: 11, name: "Mon Brkfst: Aloo Paratha", price: 80 },
    { id: 12, name: "Mon Lunch: Rajma Chawal", price: 150 },
    { id: 13, name: "Mon Dinner: Roti Sabzi", price: 120 },
    // Tuesday
    { id: 14, name: "Tue Brkfst: Poha", price: 60 },
    { id: 15, name: "Tue Lunch: Chole Bhature", price: 140 },
    { id: 16, name: "Tue Dinner: Paneer Masala", price: 180 },
    // Wednesday
    { id: 17, name: "Wed Brkfst: Idli Sambar", price: 70 },
    { id: 18, name: "Wed Lunch: Kadhi Pakoda", price: 130 },
    { id: 19, name: "Wed Dinner: Matar Paneer", price: 170 },
    // Thursday
    { id: 20, name: "Thu Brkfst: Upma", price: 60 },
    { id: 21, name: "Thu Lunch: Dal Tadka", price: 140 },
    { id: 22, name: "Thu Dinner: Mix Veg", price: 160 },
    // Friday
    { id: 23, name: "Fri Brkfst: Masala Dosa", price: 90 },
    { id: 24, name: "Fri Lunch: Veg Biryani", price: 160 },
    { id: 25, name: "Fri Dinner: Chana Puri", price: 140 },
    // Saturday
    { id: 26, name: "Sat Brkfst: Puri Sabzi", price: 80 },
    { id: 27, name: "Sat Lunch: Pav Bhaji", price: 120 },
    { id: 28, name: "Sat Dinner: Veg Thali", price: 200 },
    // Sunday
    { id: 29, name: "Sun Brkfst: Chole Kulche", price: 100 },
    { id: 30, name: "Sun Lunch: Special Thali", price: 250 },
    { id: 31, name: "Sun Dinner: Manchurian", price: 180 }
];

// 1. Function to display current Day, Date, Time, and Order Number when the application starts
function displayDateTime(orderNumber) {
    const now = new Date();
    
    // Array of day names to get the current day
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const dayName = days[now.getDay()];
    
    // Formatting date and time
    const dateStr = now.toLocaleDateString();
    const timeStr = now.toLocaleTimeString();
    
    console.log(`\n======================================`);
    console.log(`      Welcome to ${hotelName}!      `);
    console.log(`======================================`);
    console.log(`Day: ${dayName} | Date: ${dateStr} | Time: ${timeStr}`);
    console.log(`Order Number: #${orderNumber}\n`);
}

// Function to show the food menu with items and prices
function displayMenu() {
    console.log("========================= FOOD MENU =========================");
    console.log("ID\tItem\t\t\t\tPrice (Rs)");
    console.log("-------------------------------------------------------------");
    
    // Loop through the menu array and display each item
    menu.forEach(item => {
        // padEnd is used to align the text nicely
        console.log(`${item.id}\t${item.name.padEnd(25)}\tRs. ${item.price}`);
    });
    console.log("-------------------------------------------------------------\n");
}

// Main ordering function
function startOrdering(orderNumber) {
    let orderItems = []; // Array to store customer's selected items
    let ordering = true; // Boolean flag to control the loop

    // 4. Allow the customer to select multiple food items and quantities
    while (ordering) {
        // Get user input for item ID
        let itemIdStr = readline.question("Enter the Item ID you want to order (or type 'done' to finish): ");
        
        // Check if the user wants to stop ordering
        if (itemIdStr.toLowerCase() === 'done') {
            break;
        }

        // Convert input to a number
        let itemId = parseInt(itemIdStr);

        // 13. Input validation for Menu ID
        // Find if the item exists in the menu array
        let selectedItem = menu.find(i => i.id === itemId);
        if (!selectedItem) {
            console.log("❌ Invalid Item ID. Please try again.\n");
            continue; // Skip the rest of the loop and ask again
        }

        // Ask for quantity
        let qtyStr = readline.question(`How many ${selectedItem.name}s do you want? `);
        let quantity = parseInt(qtyStr);

        // 13. Input validation for Quantity
        if (isNaN(quantity) || quantity <= 0) {
            console.log("❌ Invalid quantity. Please enter a valid number greater than 0.\n");
            continue; // Skip and ask for item ID again
        }

        // Calculate total for this specific item selection
        let itemTotal = selectedItem.price * quantity;

        // Add the selected item details to the order array (using an object)
        orderItems.push({
            name: selectedItem.name,
            price: selectedItem.price,
            quantity: quantity,
            total: itemTotal
        });

        console.log(`✅ Added ${quantity} x ${selectedItem.name} to your order.\n`);
    }

    // Check if the user ordered anything at all
    if (orderItems.length === 0) {
        console.log("No items ordered. Exiting system. Have a nice day!");
        return;
    }

    // 5. Calculate subtotal, GST, and final total bill
    let subtotal = 0;
    // Loop through the ordered items to sum up the totals
    orderItems.forEach(item => {
        subtotal += item.total;
    });

    const gstRate = 0.05; // 5% GST rate
    const gstAmount = subtotal * gstRate;
    const finalTotal = subtotal + gstAmount;

    // Display summary before asking for payment
    console.log(`\n--------- Order Summary ---------`);
    console.log(`Subtotal: Rs. ${subtotal.toFixed(2)}`);
    console.log(`GST (5%): Rs. ${gstAmount.toFixed(2)}`);
    console.log(`Total Bill: Rs. ${finalTotal.toFixed(2)}\n`);

    // 6. Ask the customer for the payment amount
    let amountPaid = 0;
    while (true) {
        let payStr = readline.question(`Please enter payment amount (Rs. ${finalTotal.toFixed(2)} or more): `);
        amountPaid = parseFloat(payStr);

        // 13. Input validation for Payment Amount
        if (isNaN(amountPaid) || amountPaid < finalTotal) {
            console.log(`❌ Invalid amount. You must pay at least Rs. ${finalTotal.toFixed(2)}.\n`);
        } else {
            break; // Valid payment, break the loop
        }
    }

    // 7. Calculate the return/change amount
    const returnAmount = amountPaid - finalTotal;
    console.log(`✅ Payment successful. Return amount: Rs. ${returnAmount.toFixed(2)}\n`);

    // 8. Print the detailed bill
    printBill(orderNumber, orderItems, subtotal, gstAmount, finalTotal, amountPaid, returnAmount);

    // 9 & 10. Ask for customer rating and display thank you message
    askForRating();
}

// Function to print the detailed bill
function printBill(orderNumber, orderItems, subtotal, gstAmount, finalTotal, amountPaid, returnAmount) {
    const now = new Date();
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    
    console.log("\n=============================================================");
    console.log(`                 ${hotelName.toUpperCase()}                 `);
    console.log("=============================================================");
    console.log(`Order Number: #${orderNumber}`);
    console.log(`Date: ${now.toLocaleDateString()} | Time: ${now.toLocaleTimeString()}`);
    console.log(`Day: ${days[now.getDay()]}`);
    console.log("-------------------------------------------------------------");
    console.log("Item Name\t\t\tQty\tPrice\tTotal");
    console.log("-------------------------------------------------------------");
    
    // Display each ordered item
    orderItems.forEach(item => {
        console.log(`${item.name.padEnd(25)}\t${item.quantity}\t${item.price}\t${item.total}`);
    });
    
    console.log("-------------------------------------------------------------");
    console.log(`Subtotal:\t\t\t\tRs. ${subtotal.toFixed(2)}`);
    console.log(`GST (5%):\t\t\t\tRs. ${gstAmount.toFixed(2)}`);
    console.log(`Final Total:\t\t\t\tRs. ${finalTotal.toFixed(2)}`);
    console.log("-------------------------------------------------------------");
    console.log(`Amount Paid:\t\t\t\tRs. ${amountPaid.toFixed(2)}`);
    console.log(`Return Amount:\t\t\t\tRs. ${returnAmount.toFixed(2)}`);
    console.log("=============================================================\n");
}

// Function to ask for a customer rating
function askForRating() {
    while (true) {
        // 9. Ask for rating
        let ratingStr = readline.question("Please rate your experience from 1 to 5 stars: ");
        let rating = parseInt(ratingStr);

        // Validation for rating
        if (isNaN(rating) || rating < 1 || rating > 5) {
            console.log("❌ Invalid input. Please enter a number between 1 and 5.\n");
            continue; // Ask again
        }

        // 10. Display thank-you message based on the rating using a switch statement
        switch(rating) {
            case 5:
                console.log("🌟🌟🌟🌟🌟 Awesome! We're thrilled you had a 5-star experience! Thank you!");
                break;
            case 4:
                console.log("🌟🌟🌟🌟 Great! We're glad you enjoyed it. Thanks for the 4-star rating!");
                break;
            case 3:
                console.log("🌟🌟🌟 Thank you for your 3-star rating. We'll strive to improve.");
                break;
            case 2:
                console.log("🌟🌟 Oh no, we're sorry to hear it was only a 2-star experience. We'll do better next time.");
                break;
            case 1:
                console.log("🌟 We're deeply sorry for the 1-star experience. We will address this immediately.");
                break;
        }
        break; // Exit loop after getting a valid rating
    }
}

// Main execution block to start the program
function main() {
    // 2. Generate a unique Order Number (e.g., random 5-digit number)
    const orderNumber = Math.floor(Math.random() * 90000) + 10000; 

    displayDateTime(orderNumber);
    displayMenu();
    startOrdering(orderNumber);
}

// Start the application
main();
