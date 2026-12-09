"use client";

import Image from "next/image";
import axios from "axios";
import api from "@/lib/axios";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent } from "@/components/ui/card";
import { setOtpData } from "@/store/slices/authSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormData } from "@/validations/loginSchema";

export default function Login() {
  const router = useRouter();
  const dispatch = useDispatch();
  // Form State
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });
  // UI State
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  
  // Handle Login
  const handleLogin = async (data: LoginFormData) => {
    // cegah double click
    if (loading) return;
    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");
    try {
      const response = await api.post("/auth/login", {
        userAD: data.userAD,
        password: data.password,
      });
      const { status, otpToken, user, otpExpiredAt } = response.data;
      if (status) {
        dispatch(
          setOtpData({
            otpToken,
            otpExpiredAt,
            user,
          })
        );
        setSuccessMessage("OTP berhasil dikirim");
        setTimeout(() => {
          router.push("/auth/otp");
        }, 1000);
      }
    } catch (error: unknown) {
      console.error(error);
      if (axios.isAxiosError(error)) {
        console.log(error.response?.data);
        const status = error.response?.status;
        if (status === 429) {
          setErrorMessage("Terlalu banyak percobaan login");
        } else if (status === 423) {
          setErrorMessage("OTP sedang dikunci sementara");
        } else if (status === 422) {
          setErrorMessage("OTP masih aktif");
        } else if (status === 401) {
          setErrorMessage("Username atau password salah");
        } else {
          setErrorMessage("Terjadi kesalahan");
        }
      }
    } finally {
      // loading selesai
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0D5EF4] px-4">
      <Card className="w-full max-w-[450px] rounded-3xl shadow-xl border-0">
        <CardContent className="p-10">
          <div>
            {/* Logo */}
            <div className="mb-15 flex justify-center">
              <Image
                width={100}
                height={48}
                src="/images/logo-biru.svg"
                alt="Logo"
                priority
              />
            </div>
            {/* Logo */}
            <div>
              <form
                onSubmit={handleSubmit(handleLogin)}
              >
                <div className="space-y-6">
                  {/* ALert */}
                  {successMessage && (
                    <Alert>
                      <AlertTitle>Login Berhasil</AlertTitle>
                      <AlertDescription>
                        {successMessage}
                      </AlertDescription>
                    </Alert>
                  )}

                  {errorMessage && (
                    <Alert variant="destructive">
                      <AlertTitle>Login Gagal</AlertTitle>
                      <AlertDescription>
                        {errorMessage}
                      </AlertDescription>
                    </Alert>
                  )}
                  {/* Alert */}
                  
                  {/* Username/userAD */}
                  <div className="space-y-2">
                    <Label htmlFor="userAD">
                      Username <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="userAD"
                      {...register("userAD")}
                      placeholder="Masukkan username"
                      disabled={loading}
                    />
                    {/* Message error */}
                    {errors.userAD && (
                      <p className="text-sm text-red-500">
                        {errors.userAD.message}
                      </p>
                    )}
                    {/* Message error */}
                  </div>
                  {/* Username/userAD */}
                  
                  {/* Password */}
                  <div className="space-y-2">
                    <Label htmlFor="password">
                      Password <span className="text-red-500">*</span>
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        {...register("password")}
                        placeholder="Masukkan password"
                        disabled={loading}
                      />
                    </div>
                    {/* Message error */}
                      {errors.password && (
                        <p className="text-sm text-red-500">
                          {errors.password.message}
                        </p>
                      )}
                      {/* Message error */}
                  </div>
                  {/* Passowrd */}

                  {/* Button */}
                  <div>
                    <Button
                      className="w-full bg-[#0D5EF4] hover:bg-[#0B4ED0] text-white"
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? "Loading..." : "Login"}
                    </Button>
                  </div>
                  {/* Button */}
                </div>
              </form>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}