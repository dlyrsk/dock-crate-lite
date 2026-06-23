import {AdwNavigationView, GtkLabel} from "@gtkx/react";

// dashboard, container app, image, volume, hub

export default function LiteStackNavigation() {
	return (
		<AdwNavigationView>
			<AdwNavigationView.Page id="list" title="List">
				<GtkLabel label="list content" />
			</AdwNavigationView.Page>

			<AdwNavigationView.Page id="grid" title="Grid">
				<GtkLabel label="grid content" />
			</AdwNavigationView.Page>
		</AdwNavigationView>
	);
}
