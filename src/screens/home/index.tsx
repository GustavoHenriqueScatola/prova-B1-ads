import React from 'react'; 
import { View, Text, TextInput, TouchableOpacity,FlatList,Image, } from 'react-native'; 
import { styles } from './styles'; 
import { Product } from '../../components/product'; 

const tarefa =[{}]
export default function Home() { 
    
  return ( 
    <View style={styles.container}> 
        <View style={styles.background}>
            <Text style={styles.titleback}>Lista de Tarefas</Text>
            <Text style={styles.textback}>Adicione suas atividades a lista de tarefas</Text>
        </View>
        <View style={styles.bottom}>
            <View style={styles.form}>
                <TextInput style={styles.input}
                    placeholder="Descrição da Tarefa"
                />
                <TouchableOpacity style={styles.buttom}>
                    <Image source={require("../../../assets/add.png")}/>
                </TouchableOpacity>
        
            </View>
                <Text style={styles.emptytextUp}> Tarefas Pendentes </Text>
                <Text style={styles.emptytextdown}>Realizou todas as tarefas? Adicione tarefas a sua lista de pendências.</Text>

            <FlatList>
                data={tarefa} 
                renderItem={({item}) => <Texto>{item.name}</Text>} 
                keyExtractor={(item) => item.id}
            />
        </View>

    </View> 

  ); 
} 
