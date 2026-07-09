import { useState } from "react";
import { StyleSheet, Text, View,    } from "react-native";

export default function app() {
    const [employee ,setEmp] = useState([
        {id:1,name:"Somchai",dept:"IT"},
        {id:2,name:"Madee",dept:"Finance"},
        {id:3,name:"Pladaw",dept:"Store"}
    ]);
        return(
            <View style={styles.container}>
                <Text>Number of employee: ....Person</Text>
                {employee.map((emp)=>(
                <View key = {emp.id} style = {styles.card}>
                <Text>รหัส : {emp.id}</Text>
                <Text>ชื่อ : {emp.name}</Text>
                <Text>ตำแหน่ง : {emp.dept}</Text>
                </View> ))}
            </View>
        );
}
    const styles = StyleSheet.create({
        container: {
            flex: 1,
            padding: 20,
            backgroundColor: '#f0f0f0',
        },

        card: {
            backgroundColor: '#ffffff',
            padding: 10,
            marginBottom: 10,
            borderWidth: 1,
            borderColor: '#cccccc',
            borderRadius: 10,
        },
    });

