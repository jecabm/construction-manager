import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Modal,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import Input from "../common/Input";
import SelectField from "../common/SelectField";
import Button from "../common/Button";
import StepIndicator from "../common/StepIndicator";
import DatePickerField from "../common/DatePickerField";
import DateRangePickerModal from "../common/DateRangePickerModal";
import { IAddTradePayload, ICreateProjectRequest } from "../../interfaces";
import {
  RateType,
  TRADE_OPTIONS,
  Colors,
  Spacing,
  FontSize,
  FontWeight,
  BorderRadius,
} from "../../constants";

interface TradeFormItem extends IAddTradePayload {
  localId: string;
}

interface ProjectFormProps {
  onSubmit: (data: ICreateProjectRequest) => void;
  onCancel: () => void;
}

/**
 * Multi-step project creation form (Step 1: Info, Step 2: Trades).
 */
const ProjectForm: React.FC<ProjectFormProps> = ({ onSubmit, onCancel }) => {
  const [step, setStep] = useState(1);

  // Step 1 fields
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Step 2 fields
  const [trades, setTrades] = useState<TradeFormItem[]>([
    {
      localId: "1",
      trade: "",
      headcount: 1,
      minRate: 50,
      rateType: RateType.HOURLY,
    },
  ]);

  // Picker modals
  const [tradePickerVisible, setTradePickerVisible] = useState(false);
  const [rateTypePickerVisible, setRateTypePickerVisible] = useState(false);
  const [activeTradeIndex, setActiveTradeIndex] = useState(0);
  const [datePickerVisible, setDatePickerVisible] = useState(false);

  const handleNext = () => {
    if (!title.trim()) {
      Alert.alert("Validation", "Please enter a project title");
      return;
    }
    if (!location.trim()) {
      Alert.alert("Validation", "Please enter a project location");
      return;
    }
    setStep(2);
  };

  const handleBack = () => {
    if (step === 2) setStep(1);
    else onCancel();
  };

  const handleAddTrade = () => {
    setTrades((prev) => [
      ...prev,
      {
        localId: String(Date.now()),
        trade: "",
        headcount: 1,
        minRate: 50,
        rateType: RateType.HOURLY,
      },
    ]);
  };

  const updateTrade = (index: number, updates: Partial<TradeFormItem>) => {
    setTrades((prev) =>
      prev.map((t, i) => (i === index ? { ...t, ...updates } : t)),
    );
  };

  const handleSubmit = () => {
    const validTrades = trades.filter((t) => t.trade.trim() !== "");
    onSubmit({
      title: title.trim(),
      location: location.trim(),
      startDate,
      endDate,
      trades: validTrades.map(({ localId, ...rest }) => rest),
    });
  };

  const handleDateApply = (start: string, end: string) => {
    setStartDate(start);
    setEndDate(end);
    setDatePickerVisible(false);
  };

  const openTradePicker = (index: number) => {
    setActiveTradeIndex(index);
    setTradePickerVisible(true);
  };

  const openRateTypePicker = (index: number) => {
    setActiveTradeIndex(index);
    setRateTypePickerVisible(true);
  };

  // --- RENDER Step 1 ---
  const renderStep1 = () => (
    <View style={styles.formCard}>
      <Input
        label="Project Title"
        placeholder="e.g., Urban Redevelopment"
        value={title}
        onChangeText={setTitle}
      />
      <Input
        label="Project Location"
        placeholder="Enter address or city"
        value={location}
        onChangeText={setLocation}
        icon={<Feather name="map-pin" size={18} color={Colors.primary} />}
      />
      <View style={styles.dateRow}>
        <DatePickerField
          label="Start Date"
          value={startDate}
          onPress={() => setDatePickerVisible(true)}
          containerStyle={styles.dateField}
        />
        <DatePickerField
          label="End Date"
          value={endDate}
          onPress={() => setDatePickerVisible(true)}
          containerStyle={styles.dateField}
        />
      </View>
      <Text style={styles.hintText}>
        You can add multiple trades for a single project.{"\n"}
        Workers matching these criteria will be notified.
      </Text>
    </View>
  );

  // --- RENDER Step 2 ---
  const renderStep2 = () => (
    <View>
      <View style={styles.sectionHeader}>
        <Feather name="star" size={20} color={Colors.primary} />
        <Text style={styles.sectionTitle}>Trade Requirements</Text>
      </View>

      {trades.map((trade, index) => (
        <View key={trade.localId} style={styles.formCard}>
          <SelectField
            label="Trade"
            value={trade.trade}
            placeholder="Select trade"
            onPress={() => openTradePicker(index)}
          />
          <Input
            label="Headcount"
            value={String(trade.headcount)}
            onChangeText={(v) =>
              updateTrade(index, { headcount: parseInt(v) || 1 })
            }
            keyboardType="numeric"
          />
          <View style={styles.dateRow}>
            <Input
              label="Min Rate ($)"
              value={String(trade.minRate)}
              onChangeText={(v) =>
                updateTrade(index, { minRate: parseInt(v) || 0 })
              }
              keyboardType="numeric"
              containerStyle={styles.dateField}
            />
            <SelectField
              label="Rate Type"
              value={trade.rateType}
              placeholder="Select"
              onPress={() => openRateTypePicker(index)}
              containerStyle={styles.dateField}
            />
          </View>
        </View>
      ))}

      <Button
        title="Add Trade Requirement"
        onPress={handleAddTrade}
        variant="outline"
        size="md"
        fullWidth
        icon={<Feather name="plus-circle" size={18} color={Colors.primary} />}
        style={styles.addTradeBtn}
      />

      <Text style={styles.hintText}>
        You can add multiple trades for a single project.{"\n"}
        Workers matching these criteria will be notified.
      </Text>
    </View>
  );

  // --- Picker Modal ---
  const renderPickerModal = (
    visible: boolean,
    options: string[],
    onSelect: (value: string) => void,
    onClose: () => void,
  ) => (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <FlatList
            data={options}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.modalOption}
                onPress={() => {
                  onSelect(item);
                  onClose();
                }}
              >
                <Text style={styles.modalOptionText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
          <TouchableOpacity style={styles.modalCancel} onPress={onClose}>
            <Text style={styles.modalCancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StepIndicator currentStep={step} totalSteps={2} />

      {step === 1 && (
        <View style={styles.sectionHeader}>
          <Feather name="star" size={20} color={Colors.primary} />
          <Text style={styles.sectionTitle}>Trade Requirements</Text>
        </View>
      )}

      {step === 1 ? renderStep1() : renderStep2()}

      {/* Bottom buttons */}
      <View style={styles.bottomButtons}>
        <Button
          title="Create Project"
          onPress={step === 2 ? handleSubmit : handleNext}
          variant="primary"
          size="lg"
          fullWidth
          disabled={step === 1}
          style={step === 1 ? { opacity: 0.5 } : undefined}
        />
        <View style={styles.secondaryButtons}>
          <Button
            title={step === 2 ? "Back" : "Cancel"}
            onPress={handleBack}
            variant="ghost"
            size="md"
          />
          {step === 1 && (
            <Button
              title="Next"
              onPress={handleNext}
              variant="ghost"
              size="md"
            />
          )}
          {step === 2 && (
            <Button
              title="Cancel"
              onPress={onCancel}
              variant="ghost"
              size="md"
            />
          )}
        </View>
      </View>

      {/* Trade picker modal */}
      {renderPickerModal(
        tradePickerVisible,
        [...TRADE_OPTIONS],
        (value) => updateTrade(activeTradeIndex, { trade: value }),
        () => setTradePickerVisible(false),
      )}

      {/* Rate type picker modal */}
      {renderPickerModal(
        rateTypePickerVisible,
        Object.values(RateType),
        (value) =>
          updateTrade(activeTradeIndex, { rateType: value as RateType }),
        () => setRateTypePickerVisible(false),
      )}

      {/* Date range picker modal */}
      <DateRangePickerModal
        visible={datePickerVisible}
        startDate={startDate}
        endDate={endDate}
        onApply={handleDateApply}
        onCancel={() => setDatePickerVisible(false)}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  formCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.textPrimary,
  },
  dateRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  dateField: {
    flex: 1,
  },
  addTradeBtn: {
    marginBottom: Spacing.lg,
  },
  hintText: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    lineHeight: 20,
    marginTop: Spacing.sm,
  },
  bottomButtons: {
    paddingVertical: Spacing.xl,
  },
  secondaryButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: Spacing.md,
  },

  // Picker modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    maxHeight: 400,
    paddingTop: Spacing.lg,
  },
  modalOption: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  modalOptionText: {
    fontSize: FontSize.lg,
    color: Colors.textPrimary,
  },
  modalCancel: {
    paddingVertical: Spacing.lg,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  modalCancelText: {
    fontSize: FontSize.lg,
    color: Colors.textMuted,
    fontWeight: FontWeight.semiBold,
  },
});

export default React.memo(ProjectForm);
