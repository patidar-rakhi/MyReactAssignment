import React, { useState, useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { addExpense, getExpenses, deleteExpense, initializeDatabase } from '../utils/SQLiteHelper';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import PieChartView from '../components/PieChartView';
import BackupRestore from '../components/BackupRestore';

const Expense = () => {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    initializeDatabase();
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    const data = await getExpenses();
    console.log('Fetched expenses:', data); 
    setExpenses(data); 
  };

  const addExpenseHandler = async (category, amount) => {
    await addExpense(category, amount);
    loadExpenses(); 
  };


  const handleBackup = () => {
    //TODO: need to do this
  };

  const handleRestore = () => {
    //TODO: need to do this
  };

  return (
    <ScrollView style={styles.container}>
      <ExpenseForm onAddExpense={addExpenseHandler} />
      <ExpenseList expenses={expenses}  />
      <PieChartView expenses={expenses} />
      <BackupRestore onBackup={handleBackup} onRestore={handleRestore} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
});

export default Expense;
