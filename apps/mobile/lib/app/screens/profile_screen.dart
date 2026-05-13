import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../controllers/auth_controller.dart';

class ProfileScreen extends StatelessWidget {
  ProfileScreen({super.key});
  final auth = Get.find<AuthController>();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Profile')),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Obx(() => Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(auth.user.value?['name'] ?? 'NOX Member', style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w900)),
              Text(auth.user.value?['email'] ?? ''),
            ])),
      ),
    );
  }
}

