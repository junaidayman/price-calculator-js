// Product details
let productName = "Mens Casual Shirt";
let basePrice = 1600;
let discountPercent = 22;
let taxRate = 20;
let stockStatus = "limited"; // Possible values: "in_stock", "limited", "out_of_stock"

// Function to calculate discounted price
function calculateDiscountedPrice(price, discount) {
    return price - (price * (discount / 100));
}

// Function to calculate tax amount
function calculateTax(price, taxRate) {
    return price * (taxRate / 100);
}

// Calculate final price after discount and tax
function calculateFinalPrice(price, discount, taxRate) {
    const discountedPrice = calculateDiscountedPrice(price, discount);
    const taxAmount = calculateTax(discountedPrice, taxRate);

    return discountedPrice + taxAmount;
}

// Check shipping eligibility
function isFreeShipping(finalPrice) {
    if (finalPrice >= 500) {
        return "Free shipping";
    } else {
        return "Shipping: Rs. 49";
    }
}

// Check product stock status
function getStockMessage(status) {
    if (status === "in_stock") {
        return "Product is in stock for purchase.";
    } else if (status === "limited") {
        return "Product is in limited stock. Hurry up!";
    } else if (status === "out_of_stock") {
        return "Product is out of stock.";
    } else {
        return "Invalid stock status.";
    }
}

// Calculate product prices
const discountedPrice = calculateDiscountedPrice(basePrice, discountPercent);
const taxAmount = calculateTax(discountedPrice, taxRate);
const finalPrice = calculateFinalPrice(basePrice, discountPercent, taxRate);

// Get shipping and stock messages
const shippingMessage = isFreeShipping(finalPrice);
const stockMessage = getStockMessage(stockStatus);

// Display product price summary
console.log("==================Product Price Summary===================");
console.log(`Product Name: ${productName}`);
console.log(`Base Price: Rs. ${basePrice}`);
console.log(`Discount: ${discountPercent}%`);
console.log(`Discounted Rate: Rs. ${discountedPrice.toFixed(2)}`);
console.log(`Tax Rate: ${taxRate}%`);
console.log(`Tax Amount: Rs. ${taxAmount.toFixed(2)}`);
console.log(`Final Price: Rs. ${finalPrice.toFixed(2)}`);
console.log(`Shipping: ${shippingMessage}`);
console.log(`Stock Status: ${stockMessage}`);
console.log("============================================================");