import React from 'react';
import { SafeAreaViewBase, StatusBar, StyleSheet } from 'react-native';
import { useNewsArticles } from '../hooks/useNewsArticles';
import ArticleList from '../components/ArticleList';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function NewsApp() {
  const { articles, loading, error, refreshing, loadMore, refresh } = useNewsArticles();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
     
      <ArticleList
        articles={articles}
        loading={loading}
        error={error}
        refreshing={refreshing}
        loadMore={loadMore}
        refresh={refresh}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: 
  { 
    flex: 1 
},
});
