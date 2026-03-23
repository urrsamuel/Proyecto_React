import React from "react";
import { BaseToast, ErrorToast } from "react-native-toast-message";
import { colors } from "../colors";

export const toastConfig = {
  success: (props: any) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: colors.primary, backgroundColor: "#E8F5E9" }}
      text1Style={{ fontSize: 16, fontWeight: "bold", color: colors.primary }}
      text2Style={{ fontSize: 14, color: colors.primary }}
      text1={`🛒 ${props.text1}`}
      text2={props.text2}
    />
  ),
  error: (props: any) => (
    <ErrorToast
      {...props}
      style={{ borderLeftColor: colors.error, backgroundColor: "#FFEBEE" }}
      text1Style={{ fontSize: 16, fontWeight: "bold", color: colors.error }}
      text2Style={{ fontSize: 14, color: colors.error }}
      text1={`❌ ${props.text1}`}
      text2={props.text2}
    />
  ),
  info: (props: any) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: colors.info, backgroundColor: "#E3F2FD" }}
      text1Style={{ fontSize: 16, fontWeight: "bold", color: colors.info }}
      text2Style={{ fontSize: 14, color: colors.info }}
      text1={`ℹ️ ${props.text1}`}
      text2={props.text2}
    />
  ),
};