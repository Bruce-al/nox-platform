import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../controllers/events_controller.dart';
import 'home_screen.dart';

class SearchScreen extends StatelessWidget {
  SearchScreen({super.key});
  final city = TextEditingController(text: 'Johannesburg');
  final category = TextEditingController();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Search Events')),
      body: Padding(
        padding: const EdgeInsets.all(18),
        child: Column(children: [
          TextField(controller: city, decoration: const InputDecoration(labelText: 'City')),
          const SizedBox(height: 12),
          TextField(controller: category, decoration: const InputDecoration(labelText: 'Category')),
          const SizedBox(height: 16),
          ElevatedButton(
            onPressed: () async {
              await Get.find<EventsController>().load(city: city.text, category: category.text);
              Get.off(() => HomeScreen());
            },
            child: const Text('Apply filters'),
          ),
        ]),
      ),
    );
  }
}

