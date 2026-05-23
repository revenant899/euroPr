import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
    Alert,
    Button,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function CreateProtocol() {
  const [accidentDateTime, setAccidentDateTime] = useState("");
  const [driverName, setDriverName] = useState("");
  const [driverSurname, setDriverSurname] = useState("");
  const [driverBirthday, setDriverBirthday] = useState("");
  const [driverPhone, setDriverPhone] = useState("");
  const [licensePlate, setLicensePlate] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [damageSide, setDamageSide] = useState("");
  const [damageDescription, setDamageDescription] = useState("");
  const [photoUris, setPhotoUris] = useState<string[]>(Array(8).fill(""));

  const selectPhoto = async (index: number) => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Помилка", "Дозвіл на доступ до галереї потрібен для вибору фото.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (result.canceled) {
      return;
    }

    const uri = result.assets?.[0]?.uri;
    if (!uri) {
      return;
    }

    setPhotoUris((current) => {
      const next = [...current];
      next[index] = uri;
      return next;
    });
  };

  const submitProtocol = () => {
    if (
      !accidentDateTime.trim() ||
      !driverName.trim() ||
      !driverSurname.trim() ||
      !driverBirthday.trim() ||
      !driverPhone.trim() ||
      !licensePlate.trim() ||
      !licenseNumber.trim() ||
      !damageSide.trim() ||
      !damageDescription.trim()
    ) {
      Alert.alert("Помилка", "Заповніть всі поля перед збереженням.");
      return;
    }

    Alert.alert(
      "Протокол створено",
      `Дата та час ДТП: ${accidentDateTime}\nВодій А: ${driverName} ${driverSurname}\nТелефон: ${driverPhone}\nДеж. номер: ${licensePlate}\nФото: ${photoUris.filter(Boolean).length}`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.header}>Створити протокол</Text>

        <Text style={styles.label}>Дата та час ДТП</Text>
        <TextInput
          style={styles.input}
          value={accidentDateTime}
          onChangeText={setAccidentDateTime}
          placeholder="DD.MM.YYYY HH:MM"
          placeholderTextColor="#999"
        />

        <Text style={styles.sectionHeader}>Дані про учасника А</Text>
        <Text style={styles.label}>Імʼя</Text>
        <TextInput
          style={styles.input}
          value={driverName}
          onChangeText={setDriverName}
          placeholder="Введіть ім'я"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Прізвище</Text>
        <TextInput
          style={styles.input}
          value={driverSurname}
          onChangeText={setDriverSurname}
          placeholder="Введіть прізвище"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Дата народження</Text>
        <TextInput
          style={styles.input}
          value={driverBirthday}
          onChangeText={setDriverBirthday}
          placeholder="DD.MM.YYYY"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Телефон</Text>
        <TextInput
          style={styles.input}
          value={driverPhone}
          onChangeText={setDriverPhone}
          placeholder="+380XXXXXXXXX"
          placeholderTextColor="#999"
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>Держ. номер авто</Text>
        <TextInput
          style={styles.input}
          value={licensePlate}
          onChangeText={setLicensePlate}
          placeholder="AA0000BB"
          placeholderTextColor="#999"
        />

        <Text style={styles.sectionHeader}>Дані про посвідчення водія А</Text>
        <Text style={styles.label}>Серія та номер</Text>
        <TextInput
          style={styles.input}
          value={licenseNumber}
          onChangeText={setLicenseNumber}
          placeholder="Введіть серію та номер"
          placeholderTextColor="#999"
        />

        <Text style={styles.sectionHeader}>Вид пошкодження</Text>
        <Text style={styles.label}>Сторона</Text>
        <TextInput
          style={styles.input}
          value={damageSide}
          onChangeText={setDamageSide}
          placeholder="Наприклад, лівий бік"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Короткий опис</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={damageDescription}
          onChangeText={setDamageDescription}
          placeholder="Опис пошкоджень"
          placeholderTextColor="#999"
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <Text style={styles.sectionHeader}>Фото ДТП</Text>
        <Text style={styles.description}>Натисніть на слот, щоб вибрати фото з галереї.</Text>
        <View style={styles.photoGrid}>
          {photoUris.map((uri, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.photoSlot, uri ? styles.photoSlotActive : styles.photoSlotEmpty]}
              onPress={() => selectPhoto(index)}
            >
              <Text style={styles.photoSlotTitle}>Фото {index + 1}</Text>
              {uri ? (
                <Image source={{ uri }} style={styles.photoPreview} />
              ) : (
                <Text style={styles.photoSlotText}>Додати</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.photoCount}>Прикріплено фото: {photoUris.filter(Boolean).length} / 8</Text>

        <View style={styles.buttonContainer}>
          <Button title="Зберегти протокол" onPress={submitProtocol} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  content: {
    padding: 20,
    gap: 14,
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 10,
    color: "#1f2937",
  },
  sectionHeader: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  input: {
    backgroundColor: "#ffffff",
    borderColor: "#d1d5db",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#111827",
  },
  textArea: {
    minHeight: 100,
  },
  description: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 10,
  },
  photoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  photoSlot: {
    width: "48%",
    minHeight: 140,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  photoSlotEmpty: {
    backgroundColor: "#ffffff",
  },
  photoSlotActive: {
    backgroundColor: "#dbeafe",
    borderColor: "#2563eb",
  },
  photoPreview: {
    width: 90,
    height: 90,
    borderRadius: 10,
    marginTop: 10,
  },
  photoSlotTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  photoSlotText: {
    marginTop: 8,
    fontSize: 14,
    color: "#2563eb",
  },
  photoCount: {
    marginTop: 8,
    fontSize: 15,
    color: "#111827",
    fontWeight: "600",
  },
  buttonContainer: {
    marginTop: 18,
  },
});
