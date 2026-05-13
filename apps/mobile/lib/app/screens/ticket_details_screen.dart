import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:qr_flutter/qr_flutter.dart';

class TicketDetailsScreen extends StatelessWidget {
  TicketDetailsScreen({super.key});
  final ticket = Get.arguments as Map<String, dynamic>;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('QR Ticket')),
      body: Center(
        child: Column(mainAxisSize: MainAxisSize.min, children: [
          QrImageView(data: ticket['qrCode'], size: 260, backgroundColor: Colors.white),
          const SizedBox(height: 18),
          Text(ticket['event']['title'], style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w900)),
          Text(ticket['qrCode'], textAlign: TextAlign.center),
        ]),
      ),
    );
  }
}

