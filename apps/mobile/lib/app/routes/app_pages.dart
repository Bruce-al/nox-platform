import 'package:get/get.dart';
import '../screens/event_details_screen.dart';
import '../screens/home_screen.dart';
import '../screens/login_screen.dart';
import '../screens/profile_screen.dart';
import '../screens/register_screen.dart';
import '../screens/search_screen.dart';
import '../screens/splash_screen.dart';
import '../screens/ticket_details_screen.dart';
import '../screens/ticket_wallet_screen.dart';

abstract class Routes {
  static const splash = '/';
  static const login = '/login';
  static const register = '/register';
  static const home = '/home';
  static const search = '/search';
  static const eventDetails = '/event';
  static const ticketWallet = '/tickets';
  static const ticketDetails = '/ticket';
  static const profile = '/profile';
}

class AppPages {
  static final pages = [
    GetPage(name: Routes.splash, page: () => const SplashScreen()),
    GetPage(name: Routes.login, page: () => LoginScreen()),
    GetPage(name: Routes.register, page: () => RegisterScreen()),
    GetPage(name: Routes.home, page: () => HomeScreen()),
    GetPage(name: Routes.search, page: () => SearchScreen()),
    GetPage(name: Routes.eventDetails, page: () => EventDetailsScreen()),
    GetPage(name: Routes.ticketWallet, page: () => TicketWalletScreen()),
    GetPage(name: Routes.ticketDetails, page: () => TicketDetailsScreen()),
    GetPage(name: Routes.profile, page: () => ProfileScreen()),
  ];
}

