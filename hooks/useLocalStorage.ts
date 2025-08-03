import {useState, useEffect} from 'react';

// Tentukan generic type <T> agar hook bisa digunakan untuk tipe data apa pun
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
    // Gunakan state untuk menyimpan nilai yang akan diambil dari localStorage
    const [storedValue, setStoredValue] = useState<T>(initialValue);

    // Ambil data dari localStorage saat hook pertama kali dipanggil
    useEffect(() => {
        try {
            // Pastikan kode hanya berjalan di sisi client
            if (typeof window !== 'undefined') {
                const item = window.localStorage.getItem(key);
                if (item) {
                    // Parse JSON dan pastikan tipe datanya sesuai
                    setStoredValue(JSON.parse(item) as T);
                }
            }
        } catch (error) {
            console.error(error);
        }
    }, [key]);

    // Fungsi untuk memperbarui state dan localStorage secara bersamaan
    const setValue = (value: T) => {
        try {
            // Pastikan kode hanya berjalan di sisi client
            if (typeof window !== 'undefined') {
                setStoredValue(value);
                window.localStorage.setItem(key, JSON.stringify(value));
            }
        } catch (error) {
            console.error(error);
        }
    };

    return [storedValue, setValue];
}