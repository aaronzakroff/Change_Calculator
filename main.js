const amountDueInput = document.getElementById('amount-due');
const amountReceivedInput = document.getElementById('amount-received');
const calculateButton = document.getElementById('calculate-change');
const dollarsOutput = document.getElementById('dollars-output');
const quartersOutput = document.getElementById('quarters-output');
const dimesOutput = document.getElementById('dimes-output');
const nickelsOutput = document.getElementById('nickels-output');
const penniesOutput = document.getElementById('pennies-output');

calculateButton.addEventListener('click', calculateChange);

function calculateChange() {
  const amountDue = Math.round(parseFloat(amountDueInput.value) * 100);
  const amountReceived = Math.round(parseFloat(amountReceivedInput.value) * 100);

  if (isNaN(amountDue) || isNaN(amountReceived) || amountDue < 0 || amountReceived < 0) {
    alert('Please enter valid positive numbers for both fields.');
    return;
  }

  let change = amountReceived - amountDue;

  if (change < 0) {
    alert('Amount received must be greater than or equal to amount due.');
    return;
  }

  const dollars = Math.floor(change / 100);
  change %= 100;
  const quarters = Math.floor(change / 25);
  change %= 25;
  const dimes = Math.floor(change / 10);
  change %= 10;
  const nickels = Math.floor(change / 5);
  change %= 5;
  const pennies = change;

  dollarsOutput.textContent = dollars;
  quartersOutput.textContent = quarters;
  dimesOutput.textContent = dimes;
  nickelsOutput.textContent = nickels;
  penniesOutput.textContent = pennies;
}