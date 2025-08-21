import { SwitchProps, Switch, Pressable, View, Platform } from "react-native";
import ThemedText from "./ThemedText";
import { useThemeColor } from "@/hooks/useThemeColor";

interface Props extends SwitchProps {
  text?: string;
  value: boolean;
  className?: string;
  onValueChange: (value: boolean) => void;
}

const isAndroid = Platform.OS === "android";

const ThemedSwitch = ({
  text,
  value,
  className,
  onValueChange,
  ...rest
}: Props) => {
  const switchActiveColor = useThemeColor({}, "primary");
  return (
    <Pressable
      className={`flex flex-row items-center mx-2 justify-between active:opacity-80 ${className}`}
      onPress={() => onValueChange(!value)}
    >
      {text ? <ThemedText type="h2">{text}</ThemedText> : <View />}
      <Switch
        value={value}
        onValueChange={onValueChange}
        thumbColor={isAndroid ? switchActiveColor : ""}
        // ios_backgroundColor={value ? "green" : "red"}
        trackColor={{
          false: "grey",
          true: switchActiveColor,
        }}
        {...rest}
      />
    </Pressable>
  );
};

export default ThemedSwitch;
