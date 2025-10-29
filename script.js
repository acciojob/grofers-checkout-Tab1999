const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
  // Get all price cells
  const prices = document.querySelectorAll(".price");
  let total = 0;

  // Calculate total sum
  prices.forEach((price) => {
    total += parseFloat(price.textContent);
  });

  // Create a new table row for total
  const table = document.querySelector("table");
  const newRow = document.createElement("tr");
  const newCell = document.createElement("td");

  // Make total row span across both columns
  newCell.colSpan = 2;
  newCell.textContent = `Total: Rs ${total}`;
  newCell.style.fontWeight = "bold";

  newRow.appendChild(newCell);
  table.appendChild(newRow);
};

getSumBtn.addEventListener("click", getSum);
