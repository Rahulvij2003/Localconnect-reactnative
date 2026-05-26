import AsyncStorage from "@react-native-async-storage/async-storage";

export type StorageItemValue = string | number | boolean | null;

export class Storage {
    warn(method: string, key: string, error: unknown) {
        console.warn(`[Storage] ${method} failed for key ${key}:`, error);
    }

    retrieve<Fallback>(raw: string | null, fallback: Fallback): Fallback | null {
        if (!raw) return fallback;
        try {
            return JSON.parse(raw) as Fallback;
        } catch {
            return fallback;
        }
    }

    async getItem<Fallback extends StorageItemValue>(
        key: string,
        fallback: Fallback,
    ): Promise<Fallback | null> {
        try {
            const raw = await AsyncStorage.getItem(key);
            return this.retrieve(raw, fallback);
        } catch (e) {
            this.warn("getItem", key, e);
            return fallback;
        }
    }

    async setItem<Value extends StorageItemValue>(
        key: string,
        value: Value,
    ): Promise<boolean> {
        try {
            await AsyncStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            this.warn("setItem", key, e);
            return false;
        }
    }

    async removeItem(key: string): Promise<boolean> {
        try {
            await AsyncStorage.removeItem(key);
            return true;
        } catch (e) {
            this.warn("removeItem", key, e);
            return false;
        }
    }

    async secureGet<Fallback extends StorageItemValue>(
        key: string,
        fallback: Fallback,
    ): Promise<Fallback | null> {
        try {
            const raw = await AsyncStorage.getItem(`secure_${key}`);
            return this.retrieve(raw, fallback);
        } catch (e) {
            this.warn("secureGet", key, e);
            return fallback;
        }
    }

    async secureSet<Value extends StorageItemValue>(
        key: string,
        value: Value,
    ): Promise<boolean> {
        try {
            await AsyncStorage.setItem(`secure_${key}`, JSON.stringify(value));
            return true;
        } catch (e) {
            this.warn("secureSet", key, e);
            return false;
        }
    }

    async secureRemove(key: string): Promise<boolean> {
        try {
            await AsyncStorage.removeItem(`secure_${key}`);
            return true;
        } catch (e) {
            this.warn("secureRemove", key, e);
            return false;
        }
    }
}

export const storage = new Storage();
