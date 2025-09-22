import React from 'react';
import {
  FlatList,
  Text,
  ActivityIndicator,
  RefreshControl,
  View,
  StyleSheet,
} from 'react-native';
import { Article } from '../hooks/useNewsArticles';
import ArticleItem from './ArticleItem';

type Props = {
  articles: Article[];
  loading: boolean;
  error: string | null;
  refreshing: boolean;
  loadMore: () => void;
  refresh: () => void;
};

export default function ArticleList({
  articles,
  loading,
  error,
  refreshing,
  loadMore,
  refresh,
}: Props) {
  return (
    <View style={styles.container}>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <FlatList
        data={articles}
        keyExtractor={(_, id) => id.toString()}
        renderItem={({ item }) => <ArticleItem article={item} />}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        ListFooterComponent={
          loading && !refreshing ? <ActivityIndicator style={styles.loading} /> : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: 
  { 
    flex: 1

   },
  error:
  { 
    color: 'red', 
    textAlign: 'center', 
    margin: 8 
},
  loading: 
  { 
    marginVertical: 12 
  },
});
