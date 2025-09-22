import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';

// PieChartView Component
const PieChartView = ({ expenses }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (expenses.length === 0) {
      setChartData([]);
      return;
    }

    const categoryData = expenses.reduce((acc, { category, amount }) => {
      if (acc[category]) {
        acc[category] += amount;
      } else {
        acc[category] = amount;
      }
      return acc;
    }, {});

    const chartArray = Object.keys(categoryData).map((category) => ({
      name: category,
      population: categoryData[category],  // Ensure 'population' matches your data
      color: getRandomColor(),
      legendFontColor: "#7F7F7F",
      legendFontSize: 15,
    }));

    console.log('Chart Data:', chartArray);  // Debugging log to check data

    setChartData(chartArray);
  }, [expenses]);

  // Utility function to generate random colors
  const getRandomColor = () => {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Expense by Category</Text>
      {chartData.length > 0 ? (
        <PieChart
          data={chartData}
          width={Dimensions.get("window").width - 40}  
          height={250}  
          chartConfig={chartConfig}  
          accessor="population" 
          backgroundColor="transparent"
          paddingLeft="15"
          center={[5, 20]}  
        />
      ) : (
        <Text style={styles.noDataText}>No expenses to show</Text> 
      )}
    </View>
  );
};

const chartConfig = {
  backgroundColor: "#e26a00",
  backgroundGradientFrom: "#fb8c00",
  backgroundGradientTo: "#ffa600",
  decimalPlaces: 2,
  color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,  
  style: {
    borderRadius: 16,
  },
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10, 
    shadowColor: '#000',  
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5, 
  },
  header: {
    fontSize: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  noDataText: {
    fontSize: 16,
    textAlign: 'center',
    color: 'gray',
  },
});

export default PieChartView;
