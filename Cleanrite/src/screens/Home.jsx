import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import Header from '../components/Header'
import HomeService1 from '../components/HomeService1'
import Allcetogries from './Allcetogries'
import GettingAllCeatgories from './Admin/GettingAllCeatgories'
import AllServices from '../components/AllServices'

const Home = () => {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Header />
      <ScrollView>
      <HomeService1 />
      <Allcetogries/>
     <View style={{height:1, backgroundColor:'gray'}}></View>
     <AllServices />
     </ScrollView>
    </ScrollView>
  )
}

export default Home