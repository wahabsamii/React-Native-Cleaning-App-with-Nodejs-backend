import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons'; // Using Ionicons for back button
import { useNavigation } from '@react-navigation/native';

const faqsData = [
  { question: "What is Dustways?", answer: "Dustways is a professional cleaning service offering residential and commercial cleaning." },
  { question: "How can I book a service?", answer: "You can easily book a service through our mobile app or website with just a few taps." },
  { question: "Which areas do you serve?", answer: "We currently provide services in all major cities nationwide." },
  { question: "Can I reschedule my booking?", answer: "Yes, bookings can be rescheduled 24 hours before the service time without any fee." },
];

const Faqs = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const navigation = useNavigation();

  const toggleExpand = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };


  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>FAQs</Text>
      </View>

      {/* FAQ List */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {faqsData.map((faq, index) => (
          <View key={index} style={styles.card}>
            <TouchableOpacity onPress={() => toggleExpand(index)} style={styles.questionRow}>
              <Text style={styles.questionText}>{faq.question}</Text>
              <Icon
                name={activeIndex === index ? 'chevron-up' : 'chevron-down'}
                size={22}
                color="#2397d4"
              />
            </TouchableOpacity>
            {activeIndex === index && (
              <View style={styles.answerContainer}>
                <Text style={styles.answerText}>{faq.answer}</Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default Faqs;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2397d4',
    paddingVertical: 16,
    paddingHorizontal: 16,
    elevation: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 12,
  },
  scrollContainer: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#2397d4',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  questionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  questionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    paddingRight: 10,
  },
  answerContainer: {
    marginTop: 12,
  },
  answerText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
