import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp, RouteProp } from '@react-navigation/native';

export type RootTabParamList = {
  Home: undefined;
  Meetups: undefined;
  Groups: undefined;
  Chat: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<RootTabParamList>;
  Login: undefined;
  Splash: undefined;
  CreateMeetup: undefined;
  CreatePost: undefined;
  GroupDetail: { groupId: string };
  SingleChat: { chatId: string; userName: string };
  Notifications: undefined;
};

// Hook typing for stack navigation
export type RootStackNavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Hook typing for route props
export type RootStackRouteProp<T extends keyof RootStackParamList> = RouteProp<RootStackParamList, T>;
