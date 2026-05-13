import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../controllers/events_controller.dart';
import '../routes/app_pages.dart';
import 'widgets.dart';

class HomeScreen extends StatelessWidget {
  HomeScreen({super.key});
  final controller = Get.find<EventsController>();

  @override
  Widget build(BuildContext context) {
    controller.load();
    return NoxShell(
      title: 'Discover South Africa nightlife',
      child: Column(children: [
        Row(children: [
          Expanded(child: ElevatedButton(onPressed: () => Get.toNamed(Routes.search), child: const Text('Search'))),
          const SizedBox(width: 12),
          Expanded(child: ElevatedButton(onPressed: () => Get.toNamed(Routes.ticketWallet), child: const Text('Wallet'))),
        ]),
        const SizedBox(height: 16),
        Expanded(
          child: Obx(() => ListView.separated(
                itemCount: controller.events.length,
                separatorBuilder: (_, __) => const SizedBox(height: 12),
                itemBuilder: (_, i) {
                  final event = controller.events[i];
                  return GlassCard(
                    onTap: () => Get.toNamed(Routes.eventDetails, arguments: event),
                    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Text(event['title'], style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
                      const SizedBox(height: 6),
                      Text('${event['venue']} · ${event['city']}', style: TextStyle(color: Colors.white.withOpacity(.64))),
                      Text('R${event['price']} · ${event['category']}'),
                    ]),
                  );
                },
              )),
        ),
      ]),
    );
  }
}

