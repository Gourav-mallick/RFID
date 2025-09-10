import React, { useEffect } from "react";
import DeviceInfo from "react-native-device-info";

export async function getDeviceInfo() {
    return {
        //  uniqueId: await DeviceInfo.getUniqueId(),
         // deviceId: DeviceInfo.getDeviceId(),
          brand: DeviceInfo.getBrand(),
          model: DeviceInfo.getModel(),
          systemName: DeviceInfo.getSystemName(),
          systemVersion: DeviceInfo.getSystemVersion(),
          appName: DeviceInfo.getApplicationName(),
         // buildNumber: DeviceInfo.getBuildNumber(),
          version: DeviceInfo.getVersion(),
         // readableVersion: DeviceInfo.getReadableVersion(),
          deviceType: DeviceInfo.getDeviceType(),
          manufacturer: await DeviceInfo.getManufacturer(),
        //  totalMemory: await DeviceInfo.getTotalMemory(),
         // freeDiskStorage: await DeviceInfo.getFreeDiskStorage(),
          batteryLevel: await DeviceInfo.getBatteryLevel(),
         // ipAddress: await DeviceInfo.getIpAddress(),
         // macAddress: await DeviceInfo.getMacAddress(), // Android 6+ returns "02:00:00:00:00:00"
        }
      };