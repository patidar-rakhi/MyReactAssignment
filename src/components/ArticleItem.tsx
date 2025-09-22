import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Article } from '../hooks/useNewsArticles';

type Props = { article: Article };

export default function ArticleItem({ article }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{article.title}</Text>
      {article.description ? <Text style={styles.description}>{article.description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: 
  { 
    padding: 12, 
    borderBottomWidth: 1, 
    borderBottomColor: '#ddd' 
  },
  title: { 
    fontWeight: 'bold', 
    fontSize: 16, 
    marginBottom: 4 
  },
  description: { 
    fontSize: 14, 
    color: '#555' 
  },
});
