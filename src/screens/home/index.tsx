import React, { useState } from 'react'; 
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  Image, 
  Alert 
} from 'react-native'; 
import { styles } from './styles'; 

type Tarefa = {
  id: string;
  name: string;
};

export default function Home() { 
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [novaTarefa, setNovaTarefa] = useState("");

  
  function handleAddTarefa() {
    if (novaTarefa.trim() === "") {
      return Alert.alert("Erro", "Digite uma tarefa antes de adicionar!");
    }

    const tarefa = {
      id: String(new Date().getTime()), 
      name: novaTarefa
    };

    setTarefas(prev => [...prev, tarefa]);
    setNovaTarefa("");
  }

 
  function handleRemoveTarefa(id: string) {
    Alert.alert("Remover", "Deseja remover essa tarefa?", [
      { text: "Cancelar", style: "cancel" },
      { 
        text: "Sim", 
        onPress: () => setTarefas(prev => prev.filter(t => t.id !== id)) 
      }
    ]);
  }

  return ( 
    <View style={styles.container}> 
      <View style={styles.background}>
        <Text style={styles.titleback}>Lista de Tarefas</Text>
        <Text style={styles.textback}>Adicione suas atividades a lista de tarefas</Text>
      </View>

      <View style={styles.bottom}>
        <View style={styles.form}>
          <TextInput 
            style={styles.input}
            placeholder="Descrição da Tarefa"
            value={novaTarefa}
            onChangeText={setNovaTarefa}
          />
          <TouchableOpacity style={styles.buttom} onPress={handleAddTarefa}>
            <Image source={require("../../../assets/add.png")}/>
          </TouchableOpacity>
        </View>

        <Text style={styles.emptytextUp}>Tarefas Pendentes</Text>

        <FlatList 
          data={tarefas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={{ 
              flexDirection: "row", 
              justifyContent: "space-between", 
              alignItems: "center", 
              marginBottom: 10,
              backgroundColor: "#f2f2f2",
              padding: 10,
              borderRadius: 8
            }}>
              <Text style={{ fontSize: 16, color: "#000" }}>{item.name}</Text>
              <TouchableOpacity style={styles.buttomdelete}onPress={() => handleRemoveTarefa(item.id)}>
                <Image source={require("../../../assets/delete.png")}/>
              </TouchableOpacity>
            </View>
          )}
          ListEmptyComponent={() => (
            <Text style={styles.emptytextdown}>
              Nenhuma tarefa adicionada. Adicione tarefas à sua lista!
            </Text>
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View> 
  ); 
}
