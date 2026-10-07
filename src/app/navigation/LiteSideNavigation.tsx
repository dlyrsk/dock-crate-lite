import {AdwHeaderBar, AdwToolbarView, GtkButton, GtkLabel} from "@gtkx/react";

export default function LiteSideNavigation() {
	return (
		<AdwToolbarView>
			<AdwToolbarView.AddTopBar>
				<AdwHeaderBar>
					<AdwHeaderBar.PackEnd>
						<GtkButton iconName="list-add-symbolic" tooltipText="New Note (Ctrl+N)" onClicked={() => console.log("Add")} />
					</AdwHeaderBar.PackEnd>
				</AdwHeaderBar>
			</AdwToolbarView.AddTopBar>
			{/* scroll view? */}
			<GtkLabel label="Sidebar content" />
		</AdwToolbarView>
	);
}
