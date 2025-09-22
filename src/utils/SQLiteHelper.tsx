import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

const openDatabase = async () => {
  return await SQLite.openDatabase({ name: 'expenses.db', location: 'default' });
};

// Create the expenses table if it doesn't exist
const createTable = async () => {
  const db = await openDatabase();
  try {
    await db.transaction(tx => {
      tx.executeSql(
        'CREATE TABLE IF NOT EXISTS expenses (id INTEGER PRIMARY KEY AUTOINCREMENT, category TEXT, amount REAL, date TEXT)',
      );
    });
  } catch (error) {
    console.error('Error creating table:', error);
  }
};

// Add an expense to the database
const addExpense = async (category, amount) => {
  const db = await openDatabase();
  try {
    const date = new Date().toISOString();
    await db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO expenses (category, amount, date) VALUES (?, ?, ?)',
        [category, amount, date],
      );
    });
  } catch (error) {
    console.error('Error adding expense:', error);
  }
};

// Get all expenses from the database
const getExpenses = async () => {
  const db = await openDatabase();
  try {
    const results = await db.executeSql('SELECT * FROM expenses');
    console.log('Expenses fetched:', results[0].rows.raw()); // Log the raw results
    return results[0].rows.raw();  // Return array of expenses
  } catch (error) {
    console.error('Error fetching expenses:', error); // Log error if fetching fails
    return [];
  }
};

// Delete an expense by ID
const deleteExpense = async (id) => {
  const db = await openDatabase();
  try {
    await db.transaction(tx => {
      tx.executeSql('DELETE FROM expenses WHERE id = ?', [id]);
    });
  } catch (error) {
    console.error('Error deleting expense:', error);
  }
};

// Initialize database and create table if not exists
const initializeDatabase = async () => {
  await createTable();
};

export { addExpense, getExpenses, deleteExpense, initializeDatabase };
