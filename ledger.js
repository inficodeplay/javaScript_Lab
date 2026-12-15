
const ledger = {
  "1": {
    type: "Laptop",
    status: "CheckedIn",
    borrower: {
      name: "",
      email: ""
    },
    dueDate: ""
  },
  "2": {
    type: "Desktop",
    status: "CheckedOut",
    borrower: {
      name: "Rahul",
      email: "rahul@example.com"
    },
    dueDate: "9/5/2025"
  },
  "3": {
    type: "Monitor",
    status: "CheckedOut",
    borrower: {
      name: "Amit",
      email: "amit@example.com"
    },
    dueDate: "10/15/2025"
  }
};

// 1. Convert ledger object into JSON string
function serializeLedger(ledger) {
  return JSON.stringify(ledger);
}

// 2. Convert JSON string back into object
function loadLedger(json) {
  return JSON.parse(json);
}

// 3. Checkout device
function checkoutDevice(ledger, assetTag, borrower) {

  // Check if asset exists
  if (!ledger[assetTag]) {
    return {
      ledger,
      message: `Asset ${assetTag} was not found.`
    };
  }

  // Check if already checked out
  if (ledger[assetTag].status === "CheckedOut") {
    return {
      ledger,
      message: `Asset ${assetTag} is already checked out.`
    };
  }

  // Clone ledger
  const updatedLedger = loadLedger(serializeLedger(ledger));

  // Update borrower details
  updatedLedger[assetTag].borrower.name = borrower.name;
  updatedLedger[assetTag].borrower.email = borrower.email;

  // Update status
  updatedLedger[assetTag].status = "CheckedOut";

  return {
    ledger: updatedLedger,
    message: `Asset ${assetTag} has been checked out to ${borrower.name}.`
  };
}

// 4. Checkin device
function checkinDevice(ledger, assetTag) {

  // Check if asset exists
  if (!ledger[assetTag]) {
    return {
      ledger,
      message: `Asset ${assetTag} was not found.`
    };
  }

  // Clone ledger
  const updatedLedger = loadLedger(serializeLedger(ledger));

  // Clear borrower details
  updatedLedger[assetTag].borrower.name = "";
  updatedLedger[assetTag].borrower.email = "";

  // Reset due date
  updatedLedger[assetTag].dueDate = "";

  // Update status
  updatedLedger[assetTag].status = "CheckedIn";

  return {
    ledger: updatedLedger,
    message: `Asset ${assetTag} has been checked in.`
  };
}

// 5. List overdue devices
function listOverdueDevices(ledger, today) {

  // Convert MM/DD/YYYY into comparable numbers
  function convertDate(date) {
    const [month, day, year] = date.split("/").map(Number);

    return year * 10000 + month * 100 + day;
  }

  const todayValue = convertDate(today);

  return Object.values(ledger)

    // Find overdue devices
    .filter(device => {
      return (
        device.status === "CheckedOut" &&
        device.dueDate !== "" &&
        convertDate(device.dueDate) < todayValue
      );
    })

    // Sort by dueDate (ascending)
    .sort((a, b) => {
      return convertDate(a.dueDate) - convertDate(b.dueDate);
    });
}
