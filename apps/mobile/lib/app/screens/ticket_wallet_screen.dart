import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../controllers/tickets_controller.dart';
import '../routes/app_pages.dart';
import 'widgets.dart';

class TicketWalletScreen extends StatelessWidget {
  TicketWalletScreen({super.key});
  final controller = Get.find<TicketsController>();

  @override
  Widget build(BuildContext context) {
    controller.load();
    return NoxShell(
      title: 'Ticket Wallet',
      child: Obx(() => ListView.separated(
            itemCount: controller.tickets.length,
            separatorBuilder: (_, __) => const SizedBox(height: 12),
            itemBuilder: (_, i) {
              final ticket = controller.tickets[i];
              return GlassCard(
                onTap: () => Get.toNamed(Routes.ticketDetails, arguments: ticket),
                child: Text('${ticket['event']['title']} · ${ticket['status']}', style: const TextStyle(fontSize: 19, fontWeight: FontWeight.w800)),
              );
            },
          )),
    );
  }
}

