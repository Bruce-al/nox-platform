import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../controllers/events_controller.dart';
import '../controllers/tickets_controller.dart';

class EventDetailsScreen extends StatelessWidget {
  EventDetailsScreen({super.key});
  final event = Get.arguments as Map<String, dynamic>;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(event['title'])),
      body: ListView(padding: const EdgeInsets.all(18), children: [
        if (event['posterUrl'] != null) ClipRRect(borderRadius: BorderRadius.circular(24), child: Image.network(event['posterUrl'], height: 240, fit: BoxFit.cover)),
        const SizedBox(height: 18),
        Text(event['title'], style: const TextStyle(fontSize: 30, fontWeight: FontWeight.w900)),
        Text('${event['venue']} · ${event['city']}'),
        const SizedBox(height: 16),
        Text(event['description'] ?? ''),
        const SizedBox(height: 18),
        ElevatedButton(onPressed: () => Get.find<TicketsController>().buy(event['id']), child: Text('Book Ticket · R${event['price']}')),
        TextButton(onPressed: () => Get.find<EventsController>().bookmark(event['id']), child: const Text('Bookmark')),
      ]),
    );
  }
}

