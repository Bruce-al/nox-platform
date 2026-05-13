import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../controllers/auth_controller.dart';
import '../routes/app_pages.dart';

class LoginScreen extends StatelessWidget {
  LoginScreen({super.key});
  final email = TextEditingController(text: 'demo.user@nox.co.za');
  final password = TextEditingController(text: 'Password123!');

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(mainAxisAlignment: MainAxisAlignment.center, crossAxisAlignment: CrossAxisAlignment.start, children: [
            const Text('NOX', style: TextStyle(fontSize: 42, fontWeight: FontWeight.w900, letterSpacing: 8)),
            const Text('Own the Night.'),
            const SizedBox(height: 34),
            TextField(controller: email, decoration: const InputDecoration(labelText: 'Email')),
            const SizedBox(height: 14),
            TextField(controller: password, obscureText: true, decoration: const InputDecoration(labelText: 'Password')),
            const SizedBox(height: 18),
            ElevatedButton(onPressed: () => Get.find<AuthController>().login(email.text, password.text), child: const Text('Login')),
            TextButton(onPressed: () => Get.toNamed(Routes.register), child: const Text('Create account')),
          ]),
        ),
      ),
    );
  }
}

