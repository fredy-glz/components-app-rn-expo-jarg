import { View } from "react-native";
import {
  animationMenuRoutes,
  menuRoutes,
  uiMenuRoutes,
} from "@/constants/Routes";
import ThemedView from "@/presentation/shared/ThemedView";
import MenuItem from "@/presentation/menu/MenuItem";

const ComponentsApp = () => {
  return (
    <ThemedView margin>
      {animationMenuRoutes.map((route, idx) => (
        <MenuItem
          key={route.name}
          title={route.title}
          icon={route.icon}
          name={route.name}
          isFirst={idx === 0}
          isLast={idx === animationMenuRoutes.length - 1}
        />
      ))}
      <View className="my-3" />
      {uiMenuRoutes.map((route, idx) => (
        <MenuItem
          key={route.name}
          title={route.title}
          icon={route.icon}
          name={route.name}
          isFirst={idx === 0}
          isLast={idx === uiMenuRoutes.length - 1}
        />
      ))}
      <View className="my-3" />
      {menuRoutes.map((route, idx) => (
        <MenuItem
          key={route.name}
          title={route.title}
          icon={route.icon}
          name={route.name}
          isFirst={idx === 0}
          isLast={idx === menuRoutes.length - 1}
        />
      ))}
    </ThemedView>
  );
};

export default ComponentsApp;
